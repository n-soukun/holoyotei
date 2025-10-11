import { Authenticator } from "remix-auth";
import { Auth0Strategy } from "remix-auth-auth0";
import { User } from "@holoyotei/db";
import { env } from "../config/env";
import { prisma } from "../lib/prisma";

const auth0Strategy = new Auth0Strategy<User>(
    {
        domain: env.AUTH0_DOMAIN,
        redirectURI: env.AUTH0_CALLBACK_URL,
        clientId: env.AUTH0_CLIENT_ID,
        clientSecret: env.AUTH0_CLIENT_SECRET,
        scopes: ["openid", "profile", "email"],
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
        return user;
    }
);

export const authenticator = new Authenticator<User>().use(auth0Strategy);
