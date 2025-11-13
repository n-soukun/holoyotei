import { Authenticator } from "remix-auth";
import { Auth0Strategy } from "remix-auth-auth0";
import type { OAuth2Tokens } from "arctic";
import z from "zod";
import type { User } from "@holoyotei/db";

import { env } from "~/config/env";
import { upsertUserForAuth } from "./user.server";

interface Auth0ReturnData {
    accessToken: string;
    refreshToken: string | null;
    profile: Pick<User, "id" | "email">;
    provider: string;
}

export let authenticator = new Authenticator<Auth0ReturnData>();

authenticator.use(
    new Auth0Strategy(
        {
            domain: env.AUTH0_DOMAIN,
            clientId: env.AUTH0_CLIENT_ID,
            clientSecret: env.AUTH0_CLIENT_SECRET,
            redirectURI: env.AUTH0_CALLBACK_URL,
            scopes: ["openid", "profile", "email", "offline_access"],
        },
        async ({ tokens, request }) => {
            // here you can use the params above to get the user and return it
            // what you do inside this and how you find the user is up to you
            const userInfo = await fetchAuth0UserInfo(tokens);
            const dbUser = await upsertUserForAuth({
                email: userInfo.email,
                name: userInfo.name,
                icon: userInfo.picture,
            });
            return {
                accessToken: tokens.accessToken(),
                refreshToken: tokens.hasRefreshToken()
                    ? tokens.refreshToken()
                    : null,
                profile: dbUser,
                provider: userInfo.sub.split("|")[0] ?? "unknown",
            };
        }
    ),
    // this is optional, but if you setup more than one Auth0 instance you will
    // need to set a custom name to each one, by default is "auth0"
    "auth0"
);

const userInfoResponseDataScheme = z.object({
    sub: z.string(),
    name: z.string(),
    given_name: z.string(),
    family_name: z.string(),
    middle_name: z.string(),
    nickname: z.string(),
    preferred_username: z.string(),
    profile: z.string(),
    picture: z.string(),
    website: z.string(),
    email: z.string(),
    email_verified: z.boolean(),
    gender: z.string(),
    birthdate: z.string(),
    zoneinfo: z.string(),
    locale: z.string(),
    phone_number: z.string(),
    phone_number_verified: z.boolean(),
    address: z.object({
        country: z.string(),
    }),
    updated_at: z.string(),
});
type UserInfoResponseData = z.infer<typeof userInfoResponseDataScheme>;

async function fetchAuth0UserInfo(
    tokens: OAuth2Tokens
): Promise<UserInfoResponseData> {
    const response = await fetch(`https://${env.AUTH0_DOMAIN}/userinfo`, {
        headers: {
            Authorization: `Bearer ${tokens.accessToken()}`,
        },
    });
    if (!response.ok) {
        throw new Error("Failed to fetch user profile from Auth0");
    }
    const profile = await response.json();
    return userInfoResponseDataScheme.parse(profile);
}
