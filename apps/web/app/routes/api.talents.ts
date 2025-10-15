import { prisma } from "../lib/prisma";
import { strToBoolean } from "../utils/zod";

import type { Route } from "./+types/api.talents";
import { getLocale } from "~/middlewares/i18next";

export async function loader({ request, context }: Route.LoaderArgs) {
    const params = new URL(request.url).searchParams;
    const isGroup = strToBoolean.safeParse(params.get("isGroup")).data;
    const isGraduated = strToBoolean.safeParse(params.get("isGraduated")).data;

    const locale = getLocale(context);

    const talents = await prisma.talent.findMany({
        where: {
            isGroup: isGroup,
            isGraduated: isGraduated,
        },
        select: {
            id: true,
            nameJp: true,
            nameEn: true,
            icon: true,
        },
        orderBy: locale === "ja" ? { nameJp: "asc" } : { nameEn: "asc" }, // 日本語名順 or 英語名順
    });

    return {
        talents,
        size: talents.length,
    };
}

export type LoaderData = Awaited<ReturnType<typeof loader>>;
