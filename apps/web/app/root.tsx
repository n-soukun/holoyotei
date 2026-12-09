import { useEffect, useRef } from "react";
import type { LinksFunction } from "react-router";
import {
    Links,
    Meta,
    Outlet,
    Scripts,
    ScrollRestoration,
    useLoaderData,
    useRouteError,
    data,
    useRevalidator,
    isRouteErrorResponse,
} from "react-router";
import { useChangeLanguage } from "remix-i18next/react";
import { useSetAtom } from "jotai";
import { clsx } from "clsx";
import { useTranslation } from "react-i18next";
import { PreventFlashOnWrongTheme, Theme, ThemeProvider, useTheme } from "remix-themes";
import type { Route } from "./+types/root";
import { Toaster } from "./components/ui/sonner";

import styles from "./styles/tailwind.css?url";
import sonnerStyles from "sonner/dist/styles.css?url";

import { internalApiAs } from "./lib/internalApi.server";
import { NotFound } from "./components/NotFound";
import LogoBlack from "./assets/holoyotei_alpha_black.png";
import { useServiceWorker } from "./hooks/useServiceWorker";
import { userAtom } from "./atoms/user.atom";
import { themeSessionResolver } from "./modules/theme.server";

import type { User } from "./types/internalApi";
import { getLocale, i18nextMiddleware, localeCookie } from "./middlewares/i18next";
import { getAuth } from "./modules/accessToken.server";
import { HoloTVProvider } from "./hooks/useHoloTV";
import { NonceProvider } from "./hooks/useNonce";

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
    { rel: "stylesheet", href: sonnerStyles },
];

export const handle = { i18n: ["translation"] };

export async function loader({ request, context }: Route.LoaderArgs) {
    const nonce = context.nonce ?? "";
    const { getTheme } = await themeSessionResolver(request);
    let theme = getTheme();
    let locale = getLocale(context);

    // ログイン状態を取得（必要ならアクセストークンを更新）
    const { accessToken, headers } = await getAuth(request);

    // ユーザー情報を取得して読み込み
    let user: User | null = null;
    if (accessToken) {
        const api = internalApiAs(accessToken);
        const res = await api.me.$get();
        user = res.ok ? await res.json() : null;

        if (user) {
            if (user.locale === null) {
                // 言語設定が未保存なら、いま使っている言語を保存する
                await api.me.$patch({ json: { locale } });
            }
            locale = user.locale ?? locale;
            theme = user.theme === Theme.DARK ? Theme.DARK : user.theme === Theme.LIGHT ? Theme.LIGHT : theme;
        }
    }

    // 言語設定をCookieに保存（変わるときだけ。毎回 Set-Cookie を付けると、未ログインのページも共有キャッシュできなくなる）
    const currentLocaleCookie = await localeCookie.parse(request.headers.get("Cookie"));
    if (currentLocaleCookie !== locale) {
        headers.append("Set-Cookie", await localeCookie.serialize(locale));
    }

    return data(
        { nonce, locale, theme, user },
        { headers }
    );
}

export default function AppWithProviders() {
    const { t } = useTranslation();
    const { locale, theme, user, nonce } = useLoaderData<typeof loader>();
    const { revalidate } = useRevalidator();
    // Service Worker 登録処理
    useServiceWorker(user !== null);

    const setUser = useSetAtom(userAtom);
    const previousUserIdRef = useRef<string | null>(user?.id ?? null);

    useEffect(() => {
        // ログアウトしたら画面のユーザー情報も消す
        setUser(
            user
                ? {
                      name: user.name ?? t("user.default_name"),
                      icon: user.icon,
                      email: user.email,
                  }
                : null
        );

        // ユーザーIDが変わった場合のみ再取得（ログイン/ログアウト/ユーザー切り替え時）
        const currentUserId = user?.id ?? null;
        if (previousUserIdRef.current !== currentUserId) {
            previousUserIdRef.current = currentUserId;
            revalidate();
        }
    }, [user, setUser, t, revalidate]);

    useChangeLanguage(locale);
    return (
        <NonceProvider value={nonce}>
            <ThemeProvider specifiedTheme={theme} themeAction="/api/themes">
                <HoloTVProvider>
                    <App />
                </HoloTVProvider>
            </ThemeProvider>
        </NonceProvider>
    );
}

function App() {
    const { locale, theme: dataTheme, nonce } = useLoaderData<typeof loader>();
    const [theme] = useTheme();

    let { i18n } = useTranslation();

    return (
        <html lang={locale} dir={i18n.dir(locale)} className={clsx(theme)} suppressHydrationWarning>
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <Meta />
                <PreventFlashOnWrongTheme nonce={nonce} ssrTheme={Boolean(dataTheme)} />
                <Links nonce={nonce} />
            </head>
            <body>
                <Outlet />
                <Toaster position="top-center" theme={theme ?? undefined} />
                <ScrollRestoration nonce={nonce} />
                <Scripts nonce={nonce} />
            </body>
        </html>
    );
}

export function ErrorBoundary() {
    const loaderData = useLoaderData<typeof loader>();

    let nonce = "";
    if (loaderData && typeof loaderData.nonce === "string") {
        nonce = loaderData.nonce;
    }

    const error = useRouteError();
    const isNotFound = isRouteErrorResponse(error) && error.status === 404;
    if (!isNotFound) console.error(error);

    // 利用者には状態に応じた説明だけを見せる。内部のエラーメッセージは開発時だけ表示する
    let detail: string | null = null;
    if (isRouteErrorResponse(error)) {
        detail = `${error.status} ${error.statusText}`;
    } else if (import.meta.env.DEV && error instanceof Error) {
        detail = error.message;
    }

    // loader などが 404 を投げたときも、404 のページを出す（存在しない URL は routes/$.tsx が受ける）
    if (isNotFound) {
        return (
            <html lang="ja">
                <head>
                    <meta charSet="utf-8" />
                    <meta name="viewport" content="width=device-width, initial-scale=1" />
                    <title>Not Found</title>
                    <Meta />
                    <Links nonce={nonce} />
                </head>
                <body>
                    <NotFound />
                    <Scripts nonce={nonce} />
                </body>
            </html>
        );
    }

    return (
        <html lang="en">
            <head>
                <title>Oh no!</title>
                <Meta />
                <Links nonce={nonce} />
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
                            {detail && <div className=" text-sm text-gray-600">{detail}</div>}
                        </div>
                    </div>
                </div>
                <Scripts nonce={nonce} />
            </body>
        </html>
    );
}
