import { z } from "zod";
import { internalApi, toErrorResponse } from "../lib/internalApi.server";
import { sessionStorage } from "../modules/sessions.server";

import type { Route } from "./+types/api.users.@me.favorite-talents";
import { getErrorResponse } from "~/utils/errorResponses";

export async function loader({ request }: Route.LoaderArgs) {
    const cookie = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookie);

    if (!session.has("user")) {
        throw getErrorResponse(401);
    }

    const userId = session.get("user")!.id;

    const res = await internalApi.users[":userId"]["favorite-talents"].$get({ param: { userId } });
    if (!res.ok) {
        throw toErrorResponse(res);
    }

    return await res.json();
}

export type LoaderData = Awaited<ReturnType<typeof loader>>;

export async function action({ request }: Route.ActionArgs) {
    if (request.method !== "POST") {
        throw getErrorResponse(405);
    }

    const cookie = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookie);

    if (!session.has("user")) {
        throw getErrorResponse(401);
    }

    const userId = session.get("user")!.id;

    const data = await request.json();
    const result = z.object({ talentId: z.string() }).safeParse(data);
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

    const res = await internalApi.users[":userId"]["favorite-talents"].$put({
        param: { userId },
        json: { talentIds },
    });
    if (!res.ok) {
        throw toErrorResponse(res);
    }

    return await res.json();
}
