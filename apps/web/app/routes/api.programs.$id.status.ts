import { prisma } from "~/lib/prisma";
import type { Route } from "./+types/api.programs.$id.status";
import { getErrorResponse } from "~/utils/errorResponses";

export async function loader({ params }: Route.LoaderArgs) {
    const programId = parseInt(params.id, 10);

    if (Number.isNaN(programId) || programId <= 0) {
        throw getErrorResponse(400);
    }

    const program = await prisma.program.findUnique({
        where: { id: programId },
        select: {
            status: true,
        },
    });

    if (!program) {
        throw getErrorResponse(404);
    }

    return program;
}

export type LoaderData = Awaited<ReturnType<typeof loader>>;
