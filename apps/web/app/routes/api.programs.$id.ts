import { prisma } from "~/lib/prisma";
import type { Route } from "./+types/api.programs.$id";
import { getErrorResponse } from "~/utils/errorResponses";

export async function loader({ request, params }: Route.LoaderArgs) {
    const programId = parseInt(params.id, 10);

    if (Number.isNaN(programId) || programId <= 0) {
        throw getErrorResponse(400);
    }

    const program = await prisma.program.findUnique({
        where: { id: programId },
        select: {
            id: true,
            videoId: true,
            title: true,
            status: true,
            url: true,
            scheduledStartTime: true,
            topicId: true,
            talent: {
                select: {
                    id: true,
                    nameJp: true,
                    nameEn: true,
                    icon: true,
                    youtubeChannelUrl: true,
                },
            },
            platform: true,
            isEmbeddable: true,
        },
    });

    if (!program) {
        throw getErrorResponse(404);
    }

    return program;
}

export type LoaderData = Awaited<ReturnType<typeof loader>>;
