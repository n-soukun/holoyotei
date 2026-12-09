/**
 * 内部APIに渡す管理者の Auth0 アクセストークンの管理。
 * セッションのアクセストークンが期限切れ（または期限間近）なら、リフレッシュトークンで更新する。
 *
 * 管理者かどうか（Auth0 の権限 admin）は worker が毎回確認する。
 * admin の loader / action は、子ルートを含めて必ず requireAdmin を呼ぶこと
 * （React Router では子ルートの loader / action を親と関係なく直接呼べるため）。
 */
import { redirect, type Session } from "react-router";
import { createAdminApi, toErrorResponse, type AdminApi } from "~/lib/internalApi.server";
import { refreshAccessToken, refreshTokenCookie } from "./refreshToken.server";
import { sessionStorage, type SessionUserData } from "./sessions.server";

/** 期限のこの時間前には更新する */
const EXPIRY_MARGIN_MS = 60_000;

function parseJwtPayload(token: string): Record<string, unknown> | null {
    try {
        const payload = token.split(".")[1];
        if (!payload) return null;
        return JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    } catch {
        return null;
    }
}

/** 内部APIで使えるアクセストークンか（JWT で、期限まで余裕がある） */
function isUsableAccessToken(token: string | undefined): token is string {
    if (!token) return false;
    const exp = parseJwtPayload(token)?.exp;
    return typeof exp === "number" && exp * 1000 - EXPIRY_MARGIN_MS > Date.now();
}

/** worker でアクセストークンに管理者の権限があるか確かめた結果 */
export type AdminCheck = "ok" | "unauthorized" | "forbidden";

/** アクセストークンが管理者のものか、worker に確認する */
export async function checkAdminToken(accessToken: string): Promise<AdminCheck> {
    const res = await createAdminApi(accessToken).session.$get();
    if (res.ok) return "ok";
    // 401 / 403 は認証ミドルウェアが返すため、レスポンスの型には含まれない
    const status: number = res.status;
    if (status === 403) return "forbidden";
    if (status === 401) return "unauthorized";
    throw new Error(`Failed to check admin session: ${status}`);
}

type AdminAuth =
    | { accessToken: string; user: SessionUserData; session: Session; headers: Headers }
    | { accessToken: null; session: Session; headers: Headers };

// 1つのリクエストで複数の loader が並列に呼んでも、更新は1回だけにする
// （リフレッシュトークンのローテーションで同じトークンを2回使うと失効することがある）
const authCache = new WeakMap<Request, Promise<AdminAuth>>();

function getAdminAuth(request: Request): Promise<AdminAuth> {
    let cached = authCache.get(request);
    if (!cached) {
        cached = resolveAdminAuth(request);
        authCache.set(request, cached);
    }
    return cached;
}

async function resolveAdminAuth(request: Request): Promise<AdminAuth> {
    const cookieHeader = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookieHeader);
    const headers = new Headers();

    const user = session.get("user");
    const currentToken = session.get("accessToken");
    if (user && isUsableAccessToken(currentToken)) {
        return { accessToken: currentToken, user, session, headers };
    }

    const refreshToken = await refreshTokenCookie.parse(cookieHeader);
    if (user && refreshToken) {
        try {
            const tokens = await refreshAccessToken(refreshToken);
            if (!isUsableAccessToken(tokens.access_token)) {
                throw new Error("Refreshed access token is not usable for the internal API");
            }
            // 権限が外された管理者は、ここでログアウトさせる
            const check = await checkAdminToken(tokens.access_token);
            if (check !== "ok") throw new Error(`Refreshed token is not an admin token: ${check}`);

            session.set("accessToken", tokens.access_token);
            headers.append("Set-Cookie", await sessionStorage.commitSession(session));
            // リフレッシュトークンのローテーションに対応
            if (tokens.refresh_token) {
                headers.append("Set-Cookie", await refreshTokenCookie.serialize(tokens.refresh_token));
            }
            return { accessToken: tokens.access_token, user, session, headers };
        } catch (err) {
            console.warn("Refresh failed:", err);
        }
    }

    // 有効なトークンがない：ログイン情報が残っていれば破棄する
    if (session.has("user") || session.has("accessToken")) {
        session.unset("user");
        session.unset("accessToken");
        headers.append("Set-Cookie", await sessionStorage.commitSession(session));
    }
    if (refreshToken) {
        headers.append("Set-Cookie", await refreshTokenCookie.serialize("", { maxAge: 0 }));
    }
    return { accessToken: null, session, headers };
}

/**
 * 管理者としてログイン中であることを求める。未ログインならログインページへリダイレクトする。
 * 返す api で内部APIの /admin 以下を呼ぶ。headers はレスポンスに必ず付けること（トークンを更新したときの Cookie）。
 */
export async function requireAdmin(request: Request): Promise<{
    api: AdminApi;
    user: SessionUserData;
    session: Session;
    headers: Headers;
}> {
    const auth = await getAdminAuth(request);
    if (!auth.accessToken) throw redirect("/login", { headers: auth.headers });
    return { api: createAdminApi(auth.accessToken), user: auth.user, session: auth.session, headers: auth.headers };
}

/**
 * 内部APIのレスポンスが 401 / 403（トークンの失効・権限の剥奪）なら、ログインし直してもらう。
 * それ以外は何もしない。
 */
export async function redirectIfUnauthorized(res: { status: number }, session: Session): Promise<void> {
    if (res.status !== 401 && res.status !== 403) return;
    const headers = new Headers();
    headers.append("Set-Cookie", await sessionStorage.destroySession(session));
    headers.append("Set-Cookie", await refreshTokenCookie.serialize("", { maxAge: 0 }));
    throw redirect(res.status === 403 ? "/login?error=forbidden" : "/login", { headers });
}

/**
 * 内部APIの失敗レスポンスを処理する。`if (!res.ok) throw await apiError(res, session);` のように使う。
 * 401 / 403 ならログインページへリダイレクトし、それ以外はエラーレスポンスを返す。
 */
export async function apiError(res: { status: number; url: string }, session: Session): Promise<Response> {
    await redirectIfUnauthorized(res, session);
    return toErrorResponse(res);
}

/**
 * レスポンスに requireAdmin が返した Set-Cookie を追加する。
 * redirect など、自前で Response を作る action で使う。
 */
export function withAuthHeaders(response: Response, authHeaders: Headers): Response {
    const setCookies = authHeaders.getSetCookie();
    if (setCookies.length === 0) return response;

    const headers = new Headers(response.headers);
    for (const cookie of setCookies) headers.append("Set-Cookie", cookie);
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
