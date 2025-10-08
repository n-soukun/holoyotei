// app/sessions.ts
import { createCookieSessionStorage } from "@remix-run/node";
import type { User } from "@holoyotei/db";

type SessionData = {
    user: User;
    strategy: string;
};

type SessionFlashData = {
    error: string;
};

const isProduction = process.env.NODE_ENV === "production";

export const sessionStorage = createCookieSessionStorage<SessionData, SessionFlashData>({
    // a Cookie from `createCookie` or the CookieOptions to create one
    cookie: {
        name: "__session",
        httpOnly: true,
        maxAge: 60 * 60 * 24,
        path: "/",
        sameSite: "lax",
        secrets: [process.env.COOKIE_SECRET ?? "default"],
        secure: false,
        ...(isProduction ? { domain: process.env.COOKIE_DOMAIN, secure: true } : {}),
    },
});
