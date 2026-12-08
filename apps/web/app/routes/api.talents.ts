import { internalApi, toErrorResponse } from "~/lib/internalApi.server";

import type { Route } from "./+types/api.talents";
import { getLocale } from "~/middlewares/i18next";

export async function loader({ request, context }: Route.LoaderArgs) {
    const params = new URL(request.url).searchParams;
    const isGroup = params.get("isGroup");
    const isGraduated = params.get("isGraduated");

    const locale = getLocale(context);

    const res = await internalApi.talents.$get({
        query: {
            ...(isGroup === "true" || isGroup === "false" ? { isGroup } : {}),
            ...(isGraduated === "true" || isGraduated === "false" ? { isGraduated } : {}),
            sort: locale === "ja" ? "nameJp" : "nameEn", // 日本語名順 or 英語名順
        },
    });
    if (!res.ok) {
        throw toErrorResponse(res);
    }

    return await res.json();
}

export type LoaderData = Awaited<ReturnType<typeof loader>>;
