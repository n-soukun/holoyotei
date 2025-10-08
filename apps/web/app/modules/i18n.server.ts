import { createCookie } from "@remix-run/node";
import { RemixI18Next } from "remix-i18next/server";

import * as i18n from "../config/i18n";

export const cookie = createCookie("lng", {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 365 * 24 * 60 * 60,
});

const server = new RemixI18Next({
    detection: {
        supportedLanguages: i18n.supportedLngs,
        fallbackLanguage: i18n.fallbackLng,
        cookie,
    },
    // This is the configuration for i18next used
    // when translating messages server-side only
    i18next: {
        ...i18n,
    },
});

export default server;
