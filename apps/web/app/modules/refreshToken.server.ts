import { createCookie } from "react-router";
import { env } from "~/config/env";

export const refreshTokenCookie = createCookie("__refresh", {
    httpOnly: true,
    secure: env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // ★ 30日間
});

export type RefreshedTokens = {
    access_token: string;
    refresh_token?: string;
    id_token?: string;
    expires_in: number;
};

export async function refreshAccessToken(refreshToken: string): Promise<RefreshedTokens> {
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

    if (!response.ok) throw new RefreshTokenError(response.status);
    return await response.json();
}

/** リフレッシュトークンでの更新に失敗した。status は Auth0 の応答 */
export class RefreshTokenError extends Error {
    constructor(readonly status: number) {
        super(`Failed to refresh access token: ${status}`);
    }

    /** トークンが失効・不正（4xx）。一時的な障害（5xx）ではない */
    get isInvalidToken(): boolean {
        return this.status >= 400 && this.status < 500;
    }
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
