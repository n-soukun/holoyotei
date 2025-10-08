/**
 * By default, Remix will handle generating the HTTP Response for you.
 * You are free to delete this file if you'd like to, but if you ever want it revealed again, you can run `npx remix reveal` ✨
 * For more information, see https://remix.run/file-conventions/entry.server
 */

import type { AppLoadContext, EntryContext } from "@remix-run/node";
import { RemixServer } from "@remix-run/react";
import { isbot } from "isbot";
import { renderToReadableStream } from "react-dom/server";
import { createInstance } from "i18next";
import i18nServer from "./modules/i18n.server";
import { I18nextProvider, initReactI18next } from "react-i18next";
import * as i18n from "./config/i18n";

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
    remixContext: EntryContext,
    // This is ignored so we can keep it in the template for visibility.  Feel
    // free to delete this parameter in your app if you're not using it!
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    loadContext: AppLoadContext
) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), ABORT_DELAY);

    const url = new URL(request.url);
    const cacheKey = new Request(url.toString(), request);
    const cacheAvailable = typeof caches !== "undefined" && caches.default && loadContext.cloudflare;

    if (cacheAvailable) {
        const cache = caches.default;
        const cachedResponse = await cache.match(cacheKey);
        if (cachedResponse) {
            return new Response(cachedResponse.body, {
                headers: {
                    ...cachedResponse.headers,
                    "Custom-Cached-Response": "true",
                },
                status: cachedResponse.status,
            });
        }
    }

    const instance = createInstance();
    const lng = await i18nServer.getLocale(request);
    const ns = i18nServer.getRouteNamespaces(remixContext);

    await instance.use(initReactI18next).init({ ...i18n, lng, ns });

    const body = await renderToReadableStream(
        <I18nextProvider i18n={instance}>
            <RemixServer context={remixContext} url={request.url} abortDelay={ABORT_DELAY} />
        </I18nextProvider>,
        {
            nonce: "secretnoncevalue",
            signal: controller.signal,
            onError(error: unknown) {
                if (!controller.signal.aborted) {
                    // Log streaming rendering errors from inside the shell
                    console.error(error);
                }
                responseStatusCode = 500;
            },
        }
    );

    body.allReady.then(() => clearTimeout(timeoutId));

    if (isbot(request.headers.get("user-agent") || "")) {
        await body.allReady;
    }

    responseHeaders.set("Content-Type", "text/html");
    responseHeaders.set("Cache-Control", "public, max-age=0, s-maxage=60, stale-while-revalidate=30");
    const response = new Response(body, {
        headers: responseHeaders,
        status: responseStatusCode,
    });

    if (cacheAvailable) {
        loadContext.cloudflare.ctx.waitUntil(caches.default.put(cacheKey, response.clone()));
    }

    return response;
}
