import { z } from "zod";
import { data } from "react-router";
import { internalApiAs, toErrorResponse } from "../lib/internalApi.server";
import { requireAuth } from "../modules/accessToken.server";

import type { Route } from "./+types/api.users.@me.favorite-talents";
import { getErrorResponse } from "~/utils/errorResponses";

export async function loader({ request }: Route.LoaderArgs) {
    const { accessToken, headers } = await requireAuth(request);

    const res = await internalApiAs(accessToken).me["favorite-talents"].$get();
    if (!res.ok) {
        throw toErrorResponse(res);
    }

    return data(await res.json(), { headers });
}

export type LoaderData = Route.ComponentProps["loaderData"];

export async function action({ request }: Route.ActionArgs) {
    if (request.method !== "POST") {
        throw getErrorResponse(405);
    }

    const { accessToken, headers } = await requireAuth(request);

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        throw getErrorResponse(400);
    }
    const result = z.object({ talentId: z.string() }).safeParse(body);
    if (!result.success) {
        console.error(result.error);
        throw getErrorResponse(400);
    }
    const talentIds = result.data.talentId
        .split(",")
        .map((str) => parseInt(str, 10))
        .filter((id) => Number.isInteger(id));

    // 5件を超える場合はエラー
    if (talentIds.length > 5) {
        throw getErrorResponse(400);
    }

    const res = await internalApiAs(accessToken).me["favorite-talents"].$put({ json: { talentIds } });
    if (!res.ok) {
        throw toErrorResponse(res);
    }

    return data(await res.json(), { headers });
}
