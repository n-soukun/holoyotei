import { createCookie } from "react-router";
import { env } from "~/config/env";

/** リフレッシュトークン（と、それに合わせたセッション）の Cookie の有効期間：30日 */
export const REFRESH_TOKEN_MAX_AGE = 60 * 60 * 24 * 30;

export const refreshTokenCookie = createCookie("__refresh", {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: REFRESH_TOKEN_MAX_AGE,
});

export type RefreshedTokens = {
    access_token: string;
    refresh_token?: string;
    id_token?: string;
    expires_in: number;
};

export async function refreshAccessToken(
    refreshToken: string
): Promise<RefreshedTokens> {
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

/** リフレッシュトークンを Auth0 で失効させる（ログアウト時） */
export async function revokeRefreshToken(refreshToken: string): Promise<void> {
    const response = await fetch(`https://${env.AUTH0_DOMAIN}/oauth/revoke`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
            client_id: env.AUTH0_CLIENT_ID,
            client_secret: env.AUTH0_CLIENT_SECRET,
            token: refreshToken,
        }),
    });
    if (!response.ok) throw new Error(`Failed to revoke refresh token: ${response.status}`);
}
