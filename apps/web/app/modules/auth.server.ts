import { Authenticator } from "remix-auth";
import { Auth0Strategy } from "remix-auth-auth0";
import { User } from "@holoyotei/db";
import { env } from "../config/env";
import { prisma } from "../lib/prisma";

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

        console.log("Auth0 profile:", profile);

        if (!profile.email) {
            throw new Error("Email not found in Auth0 profile");
        }

        // ユーザー情報をデータベースに保存または更新
        let user = await prisma.user.upsert({
            where: { email: profile.email },
            update: {
                name: profile.name,
                icon: profile.picture,
            },
            create: {
                email: profile.email,
                name: profile.name,
                icon: profile.picture,
            },
        });
        return { accessToken: tokens.accessToken(), refreshToken: tokens.refreshToken(), provider, profile: user };
    }
);

export const authenticator = new Authenticator<Auth0ReturnData>().use(auth0Strategy);
