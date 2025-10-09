import { ActionFunctionArgs, LoaderFunctionArgs } from "@remix-run/node";
import { isNotFound } from "@holoyotei/db";
import { TalentUpdateInputSchema } from "@holoyotei/db/zod";
import i18nServer from "../modules/i18n.server";
import { bearerAuth } from "../middlewares/bearerAuth";
import { prisma } from "../lib/prisma";

export async function loader({ params, request }: LoaderFunctionArgs) {
    const talentId = parseInt(params.id || "", 10);
    if (Number.isNaN(talentId)) {
        return new Response("Bad Request", { status: 400 });
    }

    const locale = await i18nServer.getLocale(request);

    const talent = await prisma.talent.findUnique({
        where: {
            id: talentId,
        },
        select: {
            nameEn: true,
            nameJp: true,
            icon: true,
            programs: {
                where: {
                    status: { in: [0, 1] },
                },
                orderBy: {
                    scheduledStartTime: "asc",
                },
                take: 1,
                select: {
                    title: true,
                    thumbnail: true,
                    scheduledStartTime: true,
                    actualStartTime: true,
                    actualEndTime: true,
                    url: true,
                    topicId: true,
                    status: true,
                },
            },
            colaboPrograms: {
                where: {
                    status: { in: [0, 1] },
                },
                orderBy: {
                    scheduledStartTime: "asc",
                },
                take: 1,
                select: {
                    title: true,
                    thumbnail: true,
                    scheduledStartTime: true,
                    actualStartTime: true,
                    actualEndTime: true,
                    url: true,
                    topicId: true,
                    status: true,
                },
            },
            ytChannels: {
                select: { id: true, url: true },
                orderBy: { subscriberCount: "desc" },
                take: 1,
            },
        },
    });

    if (!talent) {
        return new Response("Not Found", { status: 404 });
    }

    let url = talent.ytChannels[0]?.url ?? "";
    let status = 0; //オフライン
    if (talent.programs[0]?.status === 1 || talent.colaboPrograms[0]?.status === 1) {
        status = 2; //配信中
        url = talent.programs[0]?.url ?? url;
    } else if (talent.programs[0]?.status === 0 || talent.colaboPrograms[0]?.status === 1) {
        status = 1; //出演中
        url = talent.programs[0]?.url ?? url;
    }

    return Response.json({
        id: talentId,
        name: locale === "ja" ? talent.nameJp : talent.nameEn,
        nameJp: talent.nameJp,
        nameEn: talent.nameEn,
        icon: talent.icon,
        banner: null,
        status,
        url,
        latestProgram: talent.programs[0] ?? talent.colaboPrograms[0] ?? null,
    });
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

export type LoaderData = {
    id: number;
    name: string;
    nameJp: string;
    nameEn: string;
    icon: string;
    banner?: string | null;
    status: number; // 0: オフライン, 1: 出演中, 2: 配信中
    url: string;
    latestProgram: {
        title: string;
        thumbnail: string;
        scheduledStartTime: string;
        actualStartTime: string | null;
        actualEndTime: string | null;
        url: string;
        topicId: string | null;
    } | null;
};
