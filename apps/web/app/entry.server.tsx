/**
 * By default, Remix will handle generating the HTTP Response for you.
 * You are free to delete this file if you'd like to, but if you ever want it revealed again, you can run `npx remix reveal` ✨
 * For more information, see https://remix.run/file-conventions/entry.server
 */

import type { EntryContext, RouterContextProvider } from "react-router";
import { ServerRouter } from "react-router";
import { renderToPipeableStream } from "react-dom/server";
import { I18nextProvider } from "react-i18next";
import { PassThrough } from "node:stream";
import { getInstance, i18nextMiddleware } from "./middlewares/i18next";

const ABORT_DELAY = 5000;

/**
 * このリクエスト用の i18next を返す。
 * どのルートにも一致しない URL（404）では root のミドルウェアが動かず未設定のため、ここで同じミドルウェアを動かして用意する。
 */
async function getI18nInstance(request: Request, routerContext: RouterContextProvider) {
    try {
        return getInstance(routerContext);
    } catch {
        await i18nextMiddleware(
            { request, context: routerContext, params: {}, unstable_pattern: "" },
            async () => new Response()
        );
        return getInstance(routerContext);
    }
}

/** ログイン状態の Cookie（セッション・リフレッシュトークン） */
const AUTH_COOKIE_PATTERN = /(?:^|;\s*)(?:__session|__refresh)=/;

/**
 * HTML の Cache-Control を決める。
 * ログイン中のページ（ユーザーごとの内容）や Cookie を設定するレスポンスを CDN などの共有キャッシュに
 * 残すと、別の人に返されてしまうため private にする。未ログインのページだけ共有キャッシュを許す。
 */
function getCacheControl(request: Request, responseHeaders: Headers): string {
    const hasAuthCookie = AUTH_COOKIE_PATTERN.test(request.headers.get("Cookie") ?? "");
    if (hasAuthCookie || responseHeaders.has("Set-Cookie")) {
        return "private, no-store";
    }
    return "public, max-age=0, s-maxage=60, stale-while-revalidate=30";
}

declare global {
    interface CacheStorage {
        default: Cache;
    }
}

export default async function handleRequest(
    request: Request,
    responseStatusCode: number,
    responseHeaders: Headers,
    entryContext: EntryContext,
    routerContext: RouterContextProvider
    // This is ignored so we can keep it in the template for visibility.  Feel
    // free to delete this parameter in your app if you're not using it!
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
) {
    const i18n = await getI18nInstance(request, routerContext);
    return new Promise((resolve, reject) => {
        let shellRendered = false;
        const nonce = routerContext.nonce;
        const { pipe, abort } = renderToPipeableStream(
            <I18nextProvider i18n={i18n}>
                <ServerRouter context={entryContext} url={request.url} nonce={nonce} />
            </I18nextProvider>,
            {
                nonce: nonce,
                onShellReady() {
                    shellRendered = true;
                    const body = new PassThrough();
                    const stream = body;

                    responseHeaders.set("Content-Type", "text/html");
                    responseHeaders.set("Cache-Control", getCacheControl(request, responseHeaders));

                    const response = new Response(stream as any, {
                        headers: responseHeaders,
                        status: responseStatusCode,
                    });

                    resolve(response);
                    pipe(body);
                },
                onShellError(error: unknown) {
                    reject(error);
                },
                onError(error: unknown) {
                    responseStatusCode = 500;
                    // Log streaming rendering errors from inside the shell
                    if (shellRendered) {
                        console.error(error);
                    }
                },
            }
        );

        setTimeout(abort, ABORT_DELAY);
    });
}
