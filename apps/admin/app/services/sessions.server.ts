import { createCookieSessionStorage, type SessionData } from "react-router";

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

const isProduction = process.env.NODE_ENV === "production";

export const sessionStorage = createCookieSessionStorage<CookieSessionData>({
    cookie: {
        name: "__session",
        httpOnly: true,
        maxAge: 60 * 60 * 24,
        path: "/",
        sameSite: "lax",
        secrets: [process.env.COOKIE_SECRET ?? "default"],
        secure: false,
        ...(isProduction
            ? { domain: process.env.COOKIE_DOMAIN, secure: true }
            : {}),
    },
});
