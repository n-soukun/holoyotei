import { Authenticator } from "remix-auth";
import { Auth0Strategy } from "remix-auth-auth0";
import type { User } from "~/types/internalApi";
import { env } from "../config/env";
import { internalApiAs } from "../lib/internalApi.server";

interface Auth0ReturnData {
    accessToken: string;
    refreshToken: string | null;
    profile: User;
    provider: string;
}

const auth0Strategy = new Auth0Strategy<Auth0ReturnData>(
    {
        domain: env.AUTH0_DOMAIN,
        redirectURI: env.AUTH0_CALLBACK_URL,
        clientId: env.AUTH0_CLIENT_ID,
        clientSecret: env.AUTH0_CLIENT_SECRET,
        scopes: ["openid", "profile", "email", "offline_access"],
        // 内部API向けのアクセストークン（JWT）を受け取る
        audience: env.AUTH0_AUDIENCE,
    },
    async ({ tokens }) => {
        // Auth0からのユーザープロフィールを取得
        const response = await fetch(`https://${env.AUTH0_DOMAIN}/userinfo`, {
            headers: {
                Authorization: `Bearer ${tokens.accessToken()}`,
            },
        });

        if (!response.ok) {
            throw new Error("Failed to fetch user profile from Auth0");
        }

        const profile = await response.json();

        const provider = profile.sub.split("|")[0] ?? "unknown";

        if (!profile.email) {
            throw new Error("Email not found in Auth0 profile");
        }

        // ユーザー情報をデータベースに保存または更新（email は worker がトークンから取る）
        const res = await internalApiAs(tokens.accessToken()).me.sync.$post({
            json: { name: profile.name ?? null, icon: profile.picture ?? null },
        });
        if (!res.ok) {
            throw new Error(`Failed to sync user: ${res.status}`);
        }
        const user = await res.json();
        return {
            accessToken: tokens.accessToken(),
            // Auth0 がリフレッシュトークンを返さない設定でもログインできるようにする
            refreshToken: tokens.hasRefreshToken() ? tokens.refreshToken() : null,
            provider,
            profile: user,
        };
    }
);

export const authenticator = new Authenticator<Auth0ReturnData>().use(auth0Strategy);
