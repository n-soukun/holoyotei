import { useEffect } from "react";
import type { LinksFunction } from "react-router";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, useLoaderData, useRouteError, data } from "react-router";
import { useChangeLanguage } from "remix-i18next/react";
import { useSetAtom } from "jotai";
import { clsx } from "clsx";
import { useTranslation } from "react-i18next";
import { PreventFlashOnWrongTheme, Theme, ThemeProvider, useTheme } from "remix-themes";
import type { Route } from "./+types/root";
import { Toaster } from "react-hot-toast";

import { prisma } from "./lib/prisma";
import LogoBlack from "./assets/holoyotei_alpha_black.png";
import styles from "./tailwind.css?url";
import { useServiceWorker } from "./hooks/useServiceWorker";
import { userAtom } from "./atoms/user.atom";
import { sessionStorage } from "./modules/sessions.server";
import { themeSessionResolver } from "./modules/theme.server";
import { HomeLayout } from "./components/layout/HomeLayout";

import "sonner/dist/styles.css";
import { getMyoshiTalents } from "./services/getMyoshiTalents";
import { getRecommendedTalents } from "./services/getRecomendedTalents";
import { getTotalLiveViewers } from "./services/getTotalLiveViewers";
import { getLocale, i18nextMiddleware, localeCookie } from "./middlewares/i18next";

export const middleware = [i18nextMiddleware];

export const links: LinksFunction = () => [
    { rel: "manifest", href: "/manifest.webmanifest" },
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

export async function loader({ request, context }: Route.LoaderArgs) {
    // テーマ情報を取得
    const { getTheme } = await themeSessionResolver(request);
    let theme = getTheme();

    // セッション情報を取得
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));
    let locale = getLocale(context);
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

    const myoshiTalentsAsync = user?.id ? getMyoshiTalents(user.id) : undefined;
    const recommendedTalentsAsync = user?.id
        ? getRecommendedTalents(
              15 - ((await myoshiTalentsAsync)?.length ?? 0),
              (await myoshiTalentsAsync)?.map((t) => t.id)
          )
        : getRecommendedTalents();

    const totalLiveViewersAsync = getTotalLiveViewers();

    return data(
        { locale, theme, user, myoshiTalentsAsync, recommendedTalentsAsync, totalLiveViewersAsync },
        { headers: { "Set-Cookie": await localeCookie.serialize(locale) } }
    );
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
    const {
        locale,
        theme: dataTheme,
        myoshiTalentsAsync,
        recommendedTalentsAsync,
        totalLiveViewersAsync,
    } = useLoaderData<typeof loader>();
    const [theme] = useTheme();

    let { i18n } = useTranslation();

    return (
        <html lang={locale} dir={i18n.dir(i18n.language)} className={clsx(theme)}>
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <Meta />
                <PreventFlashOnWrongTheme ssrTheme={Boolean(dataTheme)} />
                <Links />
            </head>
            <body>
                <HomeLayout
                    sidebarData={{
                        myoshiTalents: myoshiTalentsAsync,
                        recommendedTalents: recommendedTalentsAsync,
                        totalLiveViewers: totalLiveViewersAsync,
                    }}
                >
                    <Outlet />
                </HomeLayout>
                <Toaster position="bottom-center" />
                <ScrollRestoration />
                <Scripts />
            </body>
        </html>
    );
}

export function ErrorBoundary() {
    const error = useRouteError();
    console.error(error);
    return (
        <html lang="en">
            <head>
                <title>Oh no!</title>
                <Meta />
                <Links />
            </head>
            <body>
                <div className=" flex flex-col h-screen items-center justify-center">
                    <img src={LogoBlack} alt="HoloYotei Logo" width="256px" height="78px" />
                    <div className=" mt-4 bg-gray-100 rounded-xl overflow-hidden">
                        <div className=" p-1 bg-red-400 text-white text-xl font-bold text-center">Error</div>
                        <div className=" p-4 text-gray-800 text-center">
                            予期しないエラーが発生しました。しばらくしてからもう一度お試しください。
                            <br />
                            An unexpected error has occurred. Please try again later.
                            <hr className="my-4" />
                            <div className=" text-sm text-gray-600">{(error as Error).message}</div>
                        </div>
                    </div>
                </div>
                <Scripts />
            </body>
        </html>
    );
}
