import { ActionFunctionArgs, LoaderFunctionArgs } from "@remix-run/node";
import { bearerAuth } from "../middlewares/bearerAuth";
import { TalentCreateInputSchema } from "@holoyotei/db/zod";
import i18nServer from "../modules/i18n.server";
import { prisma } from "../lib/prisma";
import { strToBoolean } from "../utils/zod";

export async function loader({ request }: LoaderFunctionArgs) {
    const params = new URL(request.url).searchParams;
    const isGroup = strToBoolean.safeParse(params.get("isGroup")).data;
    const isGraduated = strToBoolean.safeParse(params.get("isGraduated")).data;

    const locale = await i18nServer.getLocale(request);

    const talents = await prisma.talent.findMany({
        where: {
            isGroup: isGroup,
            isGraduated: isGraduated,
        },
        orderBy: locale === "ja" ? { nameJp: "asc" } : { nameEn: "asc" }, // 日本語名順 or 英語名順
    });

    return {
        talents,
        size: talents.length,
    };
}

export type LoaderData = Awaited<ReturnType<typeof loader>>;

export async function action({ request }: ActionFunctionArgs) {
    const authResult = bearerAuth(request);
    if (!authResult) {
        return new Response("Unauthorized", { status: 401 });
    }

    switch (request.method) {
        case "POST":
        case "PUT": {
            const data = await request.json();
            const result = TalentCreateInputSchema.safeParse(data);
            if (!result.success) {
                console.error(result.error);
                return new Response("Bad Request", { status: 400 });
            }
            const talent = await prisma.talent.create({
                data: { ...result.data },
            });
            if (talent.createdAt === talent.updatedAt) {
                return Response.json(talent, { status: 201 });
            } else {
                return Response.json(talent, { status: 200 });
            }
        }
        default:
            return new Response("Method Not Allowed", { status: 405 });
    }
}
