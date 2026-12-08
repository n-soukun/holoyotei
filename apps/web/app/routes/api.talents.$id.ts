import { internalApi, toErrorResponse } from "~/lib/internalApi.server";
import { getLocale } from "~/middlewares/i18next";
import { getErrorResponse } from "~/utils/errorResponses";
import type { TalentCard } from "~/types/internalApi";

import type { Route } from "./+types/api.talents.$id";

export async function loader({ params, context }: Route.LoaderArgs) {
    const talentId = parseInt(params.id || "", 10);
    if (Number.isNaN(talentId) || talentId <= 0) {
        throw getErrorResponse(400);
    }

    const locale = getLocale(context);

    const res = await internalApi.talents[":talentId"].$get({ param: { talentId: String(talentId) } });
    if (!res.ok) {
        throw toErrorResponse(res);
    }
    const talent = await res.json();

    const data: LoaderData = {
        ...talent,
        name: locale === "ja" ? talent.nameJp : talent.nameEn,
    };
    return Response.json(data);
}

export type LoaderData = TalentCard & {
    /** ロケールに応じた表示名 */
    name: string;
};
