import { useEffect } from "react";
import type { LinksFunction, LoaderFunctionArgs } from "@remix-run/node";
import { json, Links, Meta, Outlet, Scripts, ScrollRestoration, useLoaderData } from "@remix-run/react";
import i18nServer, { cookie as localeCookie } from "./modules/i18n.server";
import { useChangeLanguage } from "remix-i18next/react";
import { prisma } from "./lib/prisma";

import styles from "./tailwind.css?url";
import { sessionStorage } from "./modules/sessions.server";
import { Toaster } from "./components/ui/sonner";
import "sonner/dist/styles.css";
import { useServiceWorker } from "./hooks/useServiceWorker";
import { Header } from "./components/Header";
import { useSetAtom } from "jotai";
import { userAtom } from "./atoms/user.atom";
import { useTranslation } from "react-i18next";
import { PreventFlashOnWrongTheme, Theme, ThemeProvider, useTheme } from "remix-themes";
import clsx from "clsx";
import { themeSessionResolver } from "./modules/theme.server";

export const links: LinksFunction = () => [
    { rel: "preconnect", href: "https://fonts.googleapis.com" },
    {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
    },
    {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&family=Noto+Sans+JP:wght@100..900&display=swap",
    },
    { rel: "stylesheet", href: styles },
];

export const handle = { i18n: ["translation"] };

export async function loader({ request }: LoaderFunctionArgs) {
    // テーマ情報を取得
    const { getTheme } = await themeSessionResolver(request);
    let theme = getTheme();

    // セッション情報を取得
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));
    let locale = await i18nServer.getLocale(request);
    let user = null;
    if (session.has("user")) {
        user = await prisma.user.findUnique({
            where: { id: session.get("user")!.id },
        });

        if (user) {
            //セッションストレージのユーザーデータを更新
            session.set("user", user);
            sessionStorage.commitSession(session);

            // ユーザーの言語設定を同期
            prisma.user.update({
                where: { id: user.id },
                data: {
                    locale,
                },
            });
        }

        locale = user?.locale ?? locale;
        theme = user?.theme === Theme.DARK ? Theme.DARK : user?.theme === Theme.LIGHT ? Theme.LIGHT : theme;
    }

    // 開発中のため固定
    // const theme = Theme.LIGHT;

    return json({ locale, theme, user }, { headers: { "Set-Cookie": await localeCookie.serialize(locale) } });
}

export default function AppWithProviders() {
    const { t } = useTranslation();
    const { locale, theme, user } = useLoaderData<typeof loader>();
    // Service Worker 登録処理
    useServiceWorker(user !== null);

    const setUser = useSetAtom(userAtom);

    useEffect(() => {
        if (user) {
            setUser({
                name: user.name ?? t("user.default_name"),
                icon: user.icon,
            });
        }
    }, [user, setUser, t]);

    useChangeLanguage(locale);
    return (
        <ThemeProvider specifiedTheme={theme} themeAction="/api/themes">
            <App />
        </ThemeProvider>
    );
}

function App() {
    const data = useLoaderData<typeof loader>();
    const [theme] = useTheme();

    return (
        <html lang={data.locale} className={clsx(theme)}>
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <Meta />
                <PreventFlashOnWrongTheme ssrTheme={Boolean(data.theme)} />
                <Links />
            </head>
            <body className=" overflow-y-scroll">
                <main className=" w-[1440px] mx-auto p-4">
                    <Header className=" mb-4" theme={theme ?? "dark"} />
                    <Outlet />
                </main>
                <Toaster />
                <ScrollRestoration />
                <Scripts />
            </body>
        </html>
    );
}
