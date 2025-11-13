import { createCookie } from "react-router";
import { env } from "~/config/env";
import { sessionStorage } from "./sessions.server";
import { prisma } from "~/lib/prisma";

export const refreshTokenCookie = createCookie("__refresh", {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // ★ 30日間
});

export async function refreshAccessToken(refreshToken: string) {
    const response = await fetch(`https://${env.AUTH0_DOMAIN}/oauth/token`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
            grant_type: "refresh_token",
            client_id: env.AUTH0_CLIENT_ID,
            client_secret: env.AUTH0_CLIENT_SECRET,
            refresh_token: refreshToken,
        }),
    });

    if (!response.ok) throw new Error("Failed to refresh access token");
    return await response.json();
}

export async function restoreSession(request: Request) {
    const cookieHeader = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookieHeader);
    const refreshToken = await refreshTokenCookie.parse(cookieHeader);

    // セッションが生きているならそのまま返す
    if (session.has("user")) return { session, headers: new Headers() };

    // セッションが切れていて、リフレッシュトークンが存在する場合
    if (refreshToken) {
        try {
            const tokens = await refreshAccessToken(refreshToken);

            // dbからユーザーを取得
            const email = tokens.id_token
                ? parseJwt(tokens.id_token)?.email
                : null;
            if (!email) throw new Error("Email not found in ID token");

            //---- ユーザー情報をDBから取得 ----//
            const user = await prisma.user.findUnique({ where: { email } });
            if (!user) throw new Error("User not found");

            // 新しいセッション発行
            session.set("accessToken", tokens.access_token);
            session.set("user", user);

            // リフレッシュトークン更新（rotation対応）
            const headers = new Headers();
            headers.append(
                "Set-Cookie",
                await sessionStorage.commitSession(session)
            );

            if (tokens.refresh_token) {
                headers.append(
                    "Set-Cookie",
                    await refreshTokenCookie.serialize(tokens.refresh_token)
                );
            }

            return { session, headers };
        } catch (err) {
            console.warn("Refresh failed:", err);
            return {
                session: null,
                headers: new Headers(),
            };
        }
    }

    // どちらもない場合
    return {
        session: null,
        headers: new Headers(),
    };
}

function parseJwt(token: string) {
    try {
        const payload = token.split(".")[1];
        return JSON.parse(Buffer.from(payload, "base64").toString("utf8"));
    } catch {
        return null;
    }
}
