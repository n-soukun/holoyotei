import { ActionFunctionArgs, createCookie, type LoaderFunctionArgs } from "@remix-run/node";
import { cacheHeader } from "pretty-cache-header";
import { z } from "zod";

import { sessionStorage } from "../modules/sessions.server";
import { resources } from "../config/i18n";
import { User } from "@holoyotei/db";
import { env } from "../config/env";
import { prisma } from "../lib/prisma";

export async function loader({ request }: LoaderFunctionArgs) {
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

export const action = async ({ request, context }: ActionFunctionArgs) => {
    // セッション情報を取得
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));

    const body = await request.formData();
    const lng = body.get("lng") as string;
    const callback = body.get("callback") as string;

    if (!callback.startsWith("/")) {
        return new Response(null, {
            status: 400,
            statusText: "Bad Request",
        });
    }

    let user: User | null = null;
    if (session.has("user")) {
        user = session.get("user")!;
        user = await prisma.user.update({
            where: { id: user.id },
            data: { locale: lng },
        });
        session.set("user", user);
    }

    const cookie = createCookie("lng", {
        httpOnly: true,
        path: "/",
        sameSite: "lax",
        secure: env.NODE_ENV === "production",
        maxAge: 365 * 24 * 60 * 60,
    });
    const serializedCookie = await cookie.serialize(lng);

    return new Response(null, {
        status: 303,
        headers: {
            Location: callback,
            "Set-Cookie": serializedCookie,
        },
    });
};
