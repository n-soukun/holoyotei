import { ActionFunctionArgs, LoaderFunctionArgs } from "@remix-run/cloudflare";
import { bearerAuth } from "../middlewares/bearerAuth";
import { ProgramUpdateInputSchema } from "@holoyotei/db/zod";
import { isNotFound } from "@holoyotei/db";
import { prisma } from "../lib/prisma";

export async function loader({ params }: LoaderFunctionArgs) {
    const programId = parseInt(params.id || "", 10);
    if (Number.isNaN(programId)) {
        return new Response("Bad Request", { status: 400 });
    }

    const program = await prisma.program.findUnique({
        where: { id: programId },
    });

    if (!program) {
        return new Response("Not Found", { status: 404 });
    }

    return Response.json(program);
}

export async function action({ request, params }: ActionFunctionArgs) {
    try {
        const authResult = bearerAuth(request);
        if (!authResult) {
            return new Response("Unauthorized", { status: 401 });
        }

        const programId = parseInt(params.id || "", 10);
        if (Number.isNaN(programId)) {
            return new Response("Bad Request", { status: 400 });
        }

        switch (request.method) {
            case "PATCH": {
                const data = await request.json();
                const result = ProgramUpdateInputSchema.safeParse(data);
                if (!result.success) {
                    console.error(result.error);
                    return new Response("Bad Request", { status: 400 });
                }
                const program = await prisma.program.update({
                    where: { id: programId },
                    data: { ...result.data },
                });
                return Response.json(program);
            }
            case "DELETE": {
                await prisma.program.delete({ where: { id: programId } });
                return new Response(null, { status: 204 });
            }
            default:
                return new Response("Method Not Allowed", { status: 405 });
        }
    } catch (error) {
        if (isNotFound(error)) {
            return new Response("Not Found", { status: 404 });
        } else {
            console.error(error);
            return new Response("Internal Server Error", { status: 500 });
        }
    }
}
