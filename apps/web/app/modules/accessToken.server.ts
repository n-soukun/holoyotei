/**
 * 内部APIに渡す Auth0 アクセストークンの管理。
 * セッションのアクセストークンが期限切れ（または期限間近）なら、リフレッシュトークンで更新する。
 */
import { redirect, type Session } from "react-router";
import { internalApiAs } from "~/lib/internalApi.server";
import { getErrorResponse } from "~/utils/errorResponses";
import { refreshAccessToken, RefreshTokenError, refreshTokenCookie, type RefreshedTokens } from "./refreshToken.server";
import { sessionStorage } from "./sessions.server";

/** 期限のこの時間前には更新する */
const EXPIRY_MARGIN_MS = 60_000;

export type AuthResult = {
    /** ログイン中なら有効なアクセストークン。未ログインなら null */
    accessToken: string | null;
    session: Session;
    /** レスポンスに付ける Set-Cookie（トークンを更新したとき・セッションを破棄したとき） */
    headers: Headers;
};

function parseJwtPayload(token: string): Record<string, unknown> | null {
    try {
        const payload = token.split(".")[1];
        if (!payload) return null;
        return JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    } catch {
        return null;
    }
}

/**
 * 内部APIで使えるアクセストークンか（JWT で、期限まで余裕がある）。
 * audience を付けずに発行された旧形式のトークンは JWT ではないので false になる。
 */
function isUsableAccessToken(token: string | undefined): token is string {
    if (!token) return false;
    const exp = parseJwtPayload(token)?.exp;
    return typeof exp === "number" && exp * 1000 - EXPIRY_MARGIN_MS > Date.now();
}

// 1つのリクエストで同じ loader が何度呼んでも、結果を使い回す
const authCache = new WeakMap<Request, Promise<AuthResult>>();

type RefreshResult = { tokens: RefreshedTokens; user: { id: string; email: string } };

/** 同じリフレッシュトークンでの更新結果を使い回す時間 */
const REFRESH_REUSE_MS = 10_000;
const refreshes = new Map<string, Promise<RefreshResult>>();

/**
 * リフレッシュトークンでアクセストークンを更新する。同じトークンでの更新は 1 回にまとめる。
 * 1 回のページ表示でも loader ごとに Request が別になるため、Request 単位では重複を防げない。
 * 同じリフレッシュトークンを何度も使うと、ローテーションの再利用検知で失効することがある。
 */
function refreshOnce(refreshToken: string): Promise<RefreshResult> {
    let pending = refreshes.get(refreshToken);
    if (!pending) {
        pending = (async () => {
            const tokens = await refreshAccessToken(refreshToken);
            if (!isUsableAccessToken(tokens.access_token)) {
                throw new Error("Refreshed access token is not usable for the internal API");
            }
            const res = await internalApiAs(tokens.access_token).me.$get();
            if (!res.ok) throw new Error(`Failed to get user: ${res.status}`);
            const user = await res.json();
            return { tokens, user: { id: user.id, email: user.email } };
        })();
        refreshes.set(refreshToken, pending);
        const forget = () => setTimeout(() => refreshes.delete(refreshToken), REFRESH_REUSE_MS);
        pending.then(forget, forget);
    }
    return pending;
}

/** リクエストのログイン状態とアクセストークンを取得する。必要ならトークンを更新する */
export function getAuth(request: Request): Promise<AuthResult> {
    let cached = authCache.get(request);
    if (!cached) {
        cached = resolveAuth(request);
        authCache.set(request, cached);
    }
    return cached;
}

async function resolveAuth(request: Request): Promise<AuthResult> {
    const cookieHeader = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookieHeader);
    const headers = new Headers();

    const currentToken = session.get("accessToken");
    if (session.has("user") && isUsableAccessToken(currentToken)) {
        return { accessToken: currentToken, session, headers };
    }

    const refreshToken = await refreshTokenCookie.parse(cookieHeader);
    if (refreshToken) {
        try {
            const { tokens, user } = await refreshOnce(refreshToken);

            session.set("user", user);
            session.set("accessToken", tokens.access_token);
            headers.append("Set-Cookie", await sessionStorage.commitSession(session));
            // リフレッシュトークンのローテーションに対応
            if (tokens.refresh_token) {
                headers.append("Set-Cookie", await refreshTokenCookie.serialize(tokens.refresh_token));
            }
            return { accessToken: tokens.access_token, session, headers };
        } catch (err) {
            console.warn("Refresh failed:", err);
            // 失効・不正なリフレッシュトークンは消す。残すとページを開くたびに Auth0 へ更新を試みて失敗する。
            // Auth0 の一時的な障害（5xx・通信エラー）では消さない（ログアウトさせない）
            if (err instanceof RefreshTokenError && err.isInvalidToken) {
                headers.append("Set-Cookie", await refreshTokenCookie.serialize("", { maxAge: 0 }));
            }
        }
    }

    // 有効なトークンがない：ログイン情報が残っていれば破棄する
    if (session.has("user") || session.has("accessToken")) {
        session.unset("user");
        session.unset("accessToken");
        headers.append("Set-Cookie", await sessionStorage.commitSession(session));
    }
    return { accessToken: null, session, headers };
}

/** ログイン必須の API 用。未ログインなら 401 を投げる */
export async function requireAuth(request: Request): Promise<AuthResult & { accessToken: string }> {
    const auth = await getAuth(request);
    // セッションを消す Set-Cookie も付けて返す
    if (!auth.accessToken) throw withAuthHeaders(getErrorResponse(401), auth.headers);
    return { ...auth, accessToken: auth.accessToken };
}

/** ログイン必須のページ用。未ログインならログインページへリダイレクトする */
export async function requireAuthOrRedirect(request: Request): Promise<AuthResult & { accessToken: string }> {
    const auth = await getAuth(request);
    if (!auth.accessToken) throw redirect("/login", { headers: auth.headers });
    return { ...auth, accessToken: auth.accessToken };
}

/**
 * レスポンスに getAuth が返した Set-Cookie を追加する。
 * 自前で Response を作る action（リダイレクトやライブラリが作るレスポンス）で使う。
 * トークンを更新したときに新しいリフレッシュトークンを捨てると、ローテーションで失効することがあるため必ず付ける。
 */
export function withAuthHeaders(response: Response, authHeaders: Headers): Response {
    const setCookies = authHeaders.getSetCookie();
    if (setCookies.length === 0) return response;

    const headers = new Headers(response.headers);
    for (const cookie of setCookies) headers.append("Set-Cookie", cookie);
    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}
