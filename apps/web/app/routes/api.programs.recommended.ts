import { data } from "react-router";
import { internalApiAs, toErrorResponse } from "~/lib/internalApi.server";
import { getAuth } from "~/modules/accessToken.server";
import type { Route } from "./+types/api.programs.recommended";

export async function loader({ request }: Route.LoaderArgs) {
    // 除外する番組ID（不正な値は無視する）
    const omitProgramIds =
        new URL(request.url).searchParams
            .get("omit")
            ?.split(",")
            .map((id) => parseInt(id.trim(), 10))
            .filter((id): id is number => !Number.isNaN(id) && id > 0) || [];

    // ログイン中ならアクセストークンを付けて呼ぶ（推しの番組が優先される）
    const { accessToken, headers } = await getAuth(request);

    const res = await internalApiAs(accessToken).programs.recommended.$get({
        query: omitProgramIds.length > 0 ? { omit: omitProgramIds.join(",") } : {},
    });
    if (!res.ok) {
        throw toErrorResponse(res);
    }

    return data(await res.json(), { headers });
}

export type LoaderData = Route.ComponentProps["loaderData"];
