import { internalApi, toErrorResponse } from "~/lib/internalApi.server";
import type { Route } from "./+types/api.programs.$id.status";
import { getErrorResponse } from "~/utils/errorResponses";

export async function loader({ params }: Route.LoaderArgs) {
    const programId = parseInt(params.id, 10);

    if (Number.isNaN(programId) || programId <= 0) {
        throw getErrorResponse(400);
    }

    const res = await internalApi.programs[":programId"].status.$get({ param: { programId: String(programId) } });
    if (!res.ok) {
        throw toErrorResponse(res);
    }

    return await res.json();
}

export type LoaderData = Awaited<ReturnType<typeof loader>>;
