import { createRoute, type RouteHandler } from "@hono/zod-openapi";
import { programSelectQuery, programsListSchema } from "../models/program.js";
import { errorSchema } from "../models/error.js";
import { prisma } from "../../../lib/prisma.js";

export const getRecommendedProgramsRoute = createRoute({
    path: "/recommended",
    method: "get",
    description: "Get recommended programs",
    tags: ["Programs"],
    responses: {
        200: {
            description: "A list of recommended programs",
            content: {
                "application/json": {
                    schema: programsListSchema,
                },
            },
        },
        500: {
            description: "Internal Server Error",
            content: {
                "application/json": {
                    schema: errorSchema,
                },
            },
        },
    },
});

export const getRecommendedProgramsHandler: RouteHandler<typeof getRecommendedProgramsRoute, {}> = async (c) => {
    try {
        const offset = 0;
        const limit = 5;

        const dbPrograms = await prisma.program.findMany({
            where: {
                status: { in: [0, 1] },
            },
            orderBy: [
                {
                    status: "desc", // 配信中のプログラムを優先
                },
                {
                    concurrentViewers: "desc", // 同時視聴者数の降順でソート
                },
                {
                    scheduledStartTime: "asc", // 開始予定時刻の降順でソート
                },
                {
                    id: "asc", // 最後にIDの昇順でソートして一意に決定
                },
            ],
            take: limit,
            skip: offset,
            select: programSelectQuery,
        });

        return c.json({ programs: dbPrograms, total: dbPrograms.length }, 200);
    } catch (error) {
        console.error("Error fetching recomended programs:", error);
        return c.json({ message: "Internal Server Error" }, 500);
    }
};
