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
import { getInstance } from "./middlewares/i18next";
import { NonceProvider } from "./hooks/useNonce";

const ABORT_DELAY = 5000;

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
    return new Promise((resolve, reject) => {
        let shellRendered = false;
        const nonce = routerContext.nonce;
        const { pipe, abort } = renderToPipeableStream(
            <NonceProvider value={nonce}>
                <I18nextProvider i18n={getInstance(routerContext)}>
                    <ServerRouter context={entryContext} url={request.url} nonce={nonce} />
                </I18nextProvider>
            </NonceProvider>,
            {
                nonce: nonce,
                onShellReady() {
                    shellRendered = true;
                    const body = new PassThrough();
                    const stream = body;

                    responseHeaders.set("Content-Type", "text/html");
                    responseHeaders.set("Cache-Control", "public, max-age=0, s-maxage=60, stale-while-revalidate=30");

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
