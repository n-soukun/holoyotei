import { internalApi, toErrorResponse } from "~/lib/internalApi.server";
import { sessionStorage } from "~/modules/sessions.server";
import type { Route } from "./+types/api.programs.recommended";

export async function loader({ request }: Route.LoaderArgs) {
    // 除外する番組ID（不正な値は無視する）
    const omitProgramIds =
        new URL(request.url).searchParams
            .get("omit")
            ?.split(",")
            .map((id) => parseInt(id.trim(), 10))
            .filter((id): id is number => !Number.isNaN(id) && id > 0) || [];

    // セッション情報を取得
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));
    const userId = session.has("user") ? session.get("user")?.id : undefined;

    const res = await internalApi.programs.recommended.$get({
        query: {
            ...(userId ? { userId } : {}),
            ...(omitProgramIds.length > 0 ? { omit: omitProgramIds.join(",") } : {}),
        },
    });
    if (!res.ok) {
        throw toErrorResponse(res);
    }

    return await res.json();
}

export type LoaderData = Awaited<ReturnType<typeof loader>>;
