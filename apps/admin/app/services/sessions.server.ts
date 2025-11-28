// app/sessions.ts
import { createCookieSessionStorage, type SessionData } from "react-router";
import type { User } from "@holoyotei/db";

export type SessionUserData = Pick<User, "id" | "email">;

type CookieSessionData = SessionData & {
    user: SessionUserData;
    accessToken: string;
    strategy: string;
    error: string;
};

const isProduction = process.env.NODE_ENV === "production";

export const sessionStorage = createCookieSessionStorage<CookieSessionData>({
    // a Cookie from `createCookie` or the CookieOptions to create one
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
