import { prisma } from "../lib/prisma";
import { getLocale } from "~/middlewares/i18next";

import type { Route } from "./+types/api.talents.$id";

export async function loader({ params, context }: Route.LoaderArgs) {
    const talentId = parseInt(params.id || "", 10);
    if (Number.isNaN(talentId)) {
        return new Response("Bad Request", { status: 400 });
    }

    const locale = getLocale(context);

    const talent = await prisma.talent.findUnique({
        where: {
            id: talentId,
        },
        select: {
            nameEn: true,
            nameJp: true,
            icon: true,
            banner: true,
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
    if (talent.programs[0]?.status === 1) {
        status = 2; //配信中
        url = talent.programs[0]?.url ?? url;
    } else if (talent.colaboPrograms[0]?.status === 1) {
        status = 1; //出演中１
        url = talent.programs[0]?.url ?? url;
    }

    return Response.json({
        id: talentId,
        name: locale === "ja" ? talent.nameJp : talent.nameEn,
        nameJp: talent.nameJp,
        nameEn: talent.nameEn,
        icon: talent.icon,
        banner: talent.banner,
        status,
        url,
        latestProgram: talent.programs[0] ?? talent.colaboPrograms[0] ?? null,
    });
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
