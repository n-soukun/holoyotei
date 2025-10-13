import { prisma } from "~/lib/prisma";
import type { Route } from "./+types/api.programs.$id";

export async function loader({ request, params }: Route.LoaderArgs) {
    const programId = parseInt(params.id, 10);

    if (Number.isNaN(programId) || programId <= 0) {
        throw new Response("Bad Request", { status: 400 });
    }

    const program = await prisma.program.findUnique({
        where: { id: programId },
        include: {
            talent: true,
        },
    });

    if (!program) {
        throw new Response("Not Found", { status: 404 });
    }

    return program;
}

export type LoaderData = Awaited<ReturnType<typeof loader>>;
