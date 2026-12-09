import { Authenticator } from "remix-auth";
import { Auth0Strategy } from "remix-auth-auth0";
import type { OAuth2Tokens } from "arctic";
import z from "zod";

import { env } from "~/config/env";
import type { SessionUserData } from "./sessions.server";

interface Auth0ReturnData {
  accessToken: string;
  refreshToken: string | null;
  profile: SessionUserData;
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
      // 内部APIで検証できるアクセストークン（JWT）を受け取る
      audience: env.AUTH0_AUDIENCE,
    },
    async ({ tokens }) => {
      // 管理者の権限は worker が確認する（callback で /admin/session を呼ぶ）。
      // 管理画面へのログインでは DB にユーザーを作らない。
      const userInfo = await fetchAuth0UserInfo(tokens);
      return {
        accessToken: tokens.accessToken(),
        refreshToken: tokens.hasRefreshToken() ? tokens.refreshToken() : null,
        profile: {
          sub: userInfo.sub,
          email: userInfo.email ?? "",
          name: userInfo.name ?? null,
          picture: userInfo.picture ?? null,
        },
        provider: userInfo.sub.split("|")[0] ?? "unknown",
      };
    }
  ),
  "auth0"
);

const userInfoResponseDataScheme = z.object({
  sub: z.string(),
  name: z.string().optional(),
  picture: z.string().optional(),
  email: z.string().optional(),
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
