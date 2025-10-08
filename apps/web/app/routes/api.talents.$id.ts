import { ActionFunctionArgs, LoaderFunctionArgs } from "@remix-run/node";
import { isNotFound } from "@holoyotei/db";
import { TalentUpdateInputSchema } from "@holoyotei/db/zod";
import { bearerAuth } from "../middlewares/bearerAuth";
import { prisma } from "../lib/prisma";

export async function loader({ params }: LoaderFunctionArgs) {
    const talentId = parseInt(params.id || "", 10);
    if (Number.isNaN(talentId)) {
        return new Response("Bad Request", { status: 400 });
    }

    const talent = await prisma.talent.findUnique({ where: { id: talentId } });

    if (!talent) {
        return new Response("Not Found", { status: 404 });
    }

    return Response.json(talent);
}

export async function action({ request, params }: ActionFunctionArgs) {
    try {
        const authResult = bearerAuth(request);
        if (!authResult) {
            return new Response("Unauthorized", { status: 401 });
        }

        const talentId = parseInt(params.id || "", 10);
        if (Number.isNaN(talentId)) {
            return new Response("Bad Request", { status: 400 });
        }

        switch (request.method) {
            case "PATCH": {
                const data = await request.json();
                const result = TalentUpdateInputSchema.safeParse(data);
                if (!result.success) {
                    console.error(result.error);
                    return new Response("Bad Request", { status: 400 });
                }
                const program = await prisma.talent.update({
                    where: { id: talentId },
                    data: { ...result.data },
                });
                return Response.json(program);
            }
            case "DELETE": {
                await prisma.talent.delete({ where: { id: talentId } });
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
