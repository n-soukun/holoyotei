import { initReactI18next } from "react-i18next";
import { createCookie } from "react-router";
import { createI18nextMiddleware } from "remix-i18next/middleware";
import en from "~/locales/en";
import ja from "~/locales/ja";

export const localeCookie = createCookie("lng", {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 365 * 24 * 60 * 60,
});

export const [i18nextMiddleware, getLocale, getInstance] = createI18nextMiddleware({
    detection: {
        supportedLanguages: ["en", "ja"],
        fallbackLanguage: "en",
        cookie: localeCookie,
    },
    i18next: {
        resources: { en: { translation: en }, ja: { translation: ja } },
        // Other i18next options are available here
    },
    plugins: [initReactI18next],
});
