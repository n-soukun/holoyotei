import { createCookieSessionStorage, type SessionData } from "react-router";
import { env } from "~/config/env";
import { REFRESH_TOKEN_MAX_AGE } from "./refreshToken.server";

/** セッションに保存する管理者の情報（Auth0 のプロフィール） */
export type SessionUserData = {
    /** Auth0 のユーザー ID */
    sub: string;
    email: string;
    name: string | null;
    picture: string | null;
};

type CookieSessionData = SessionData & {
    user: SessionUserData;
    accessToken: string;
    provider: string;
    strategy: string;
    error: string;
};

const isProduction = env.NODE_ENV === "production";

export const sessionStorage = createCookieSessionStorage<CookieSessionData>({
    cookie: {
        name: "__session",
        httpOnly: true,
        // リフレッシュトークンと同じ期間にする。セッション（管理者のプロフィール）が先に消えると、
        // アクセストークンを更新できずにログインし直しになる。アクセストークンの期限は別に確認している
        maxAge: REFRESH_TOKEN_MAX_AGE,
        path: "/",
        sameSite: "lax",
        secrets: [env.COOKIE_SECRET],
        secure: isProduction,
        ...(isProduction ? { domain: env.COOKIE_DOMAIN } : {}),
    },
});
