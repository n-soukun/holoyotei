import { ActionFunctionArgs } from "@remix-run/cloudflare";
import { bearerAuth } from "../middlewares/bearerAuth";
import { ProgramCreateInputSchema } from "@holoyotei/db/zod";
import { prisma } from "../lib/prisma";

export async function loader() {
    const programs = await prisma.program.findMany();

    return Response.json({
        programs,
        size: programs.length,
    });
}

export async function action({ request }: ActionFunctionArgs) {
    const authResult = bearerAuth(request);
    if (!authResult) {
        return new Response("Unauthorized", { status: 401 });
    }

    switch (request.method) {
        case "POST": {
            const data = await request.json();
            const result = ProgramCreateInputSchema.safeParse(data);
            if (!result.success) {
                console.error(result.error);
                return new Response("Bad Request", { status: 400 });
            }
            const program = await prisma.program.create({
                data: { ...result.data },
            });

            if (program.createdAt === program.updatedAt) {
                return Response.json(program, { status: 201 });
            } else {
                return Response.json(program, { status: 200 });
            }
        }
        default:
            return new Response("Method Not Allowed", { status: 405 });
    }
}
