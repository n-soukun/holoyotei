import { createCookie } from "react-router";
import { cacheHeader } from "pretty-cache-header";
import { z } from "zod";

import { getAuth, withAuthHeaders } from "../modules/accessToken.server";
import { resources, supportedLngs } from "../config/i18n";
import { internalApiAs } from "../lib/internalApi.server";

import type { Route } from "./+types/api_.locales";
import { localeCookie } from "~/middlewares/i18next";

export async function loader({ request }: Route.LoaderArgs) {
    const url = new URL(request.url);

    // `resources` is only available server-side, but TS doesn't know so we have
    // to assert it's not undefined here and assign it to another constant to
    // avoid TS errors below
    const languages = resources! as unknown as Record<string, Record<string, Record<string, string>>>;

    const lng = z
        .string()
        .refine((lng): lng is keyof typeof languages => Object.keys(languages).includes(lng))
        .parse(url.searchParams.get("lng"));

    const namespaces = languages[lng];

    const ns = z
        .string()
        .refine((ns): ns is keyof typeof namespaces => {
            return Object.keys(languages[lng]).includes(ns);
        })
        .parse(url.searchParams.get("ns"));

    const headers = new Headers();

    // On production, we want to add cache headers to the response
    if (process.env.NODE_ENV === "production") {
        headers.set(
            "Cache-Control",
            cacheHeader({
                maxAge: "5m", // Cache in the browser for 5 minutes
                sMaxage: "1d", // Cache in the CDN for 1 day
                // Serve stale content while revalidating for 7 days
                staleWhileRevalidate: "7d",
                // Serve stale content if there's an error for 7 days
                staleIfError: "7d",
            })
        );
    }

    return Response.json(namespaces[ns], { headers });
}

/**
 * 言語を切り替えたあとの戻り先。同じサイトのパスだけを許す
 * （`//evil.com` や `/\evil.com` のような、外部サイトへのリダイレクトになる値は null）。
 */
function toSameOriginPath(callback: FormDataEntryValue | null, requestUrl: string): string | null {
    if (typeof callback !== "string" || !callback.startsWith("/")) return null;
    const base = new URL(requestUrl);
    const url = new URL(callback, base);
    if (url.origin !== base.origin) return null;
    return url.pathname + url.search + url.hash;
}

export const action = async ({ request }: Route.ActionArgs) => {
    const body = await request.formData();
    const lng = body.get("lng");
    const callback = toSameOriginPath(body.get("callback"), request.url);

    if (callback === null || typeof lng !== "string" || !supportedLngs.includes(lng)) {
        return new Response(null, {
            status: 400,
            statusText: "Bad Request",
        });
    }

    // ログイン中ならユーザーの言語設定も更新
    const { accessToken, headers: authHeaders } = await getAuth(request);
    if (accessToken) {
        const res = await internalApiAs(accessToken).me.$patch({ json: { locale: lng } });
        if (!res.ok) {
            console.error("Failed to update user locale:", res.status);
        }
    }

    const serializedCookie = await localeCookie.serialize(lng);

    const response = new Response(null, {
        status: 303,
        headers: {
            Location: callback,
            "Set-Cookie": serializedCookie,
        },
    });
    return withAuthHeaders(response, authHeaders);
};
