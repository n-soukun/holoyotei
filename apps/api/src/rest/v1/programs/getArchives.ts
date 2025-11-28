import { createRoute, type RouteHandler } from "@hono/zod-openapi";
import { getProgramsListParamsSchema, programSelectQuery, programsListSchema } from "../models/program.js";
import { errorSchema } from "../models/error.js";
import { prisma } from "../../../lib/prisma.js";

export const getArchivesProgramsRoute = createRoute({
    path: "/archives",
    method: "get",
    description: "Get archived programs",
    tags: ["Programs"],
    responses: {
        200: {
            description: "A list of archived programs",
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

export const getArchivesProgramsHandler: RouteHandler<typeof getArchivesProgramsRoute, {}> = async (c) => {
    try {
        const offset = 0;
        const limit = 5;

        const dbPrograms = await prisma.program.findMany({
            where: {
                status: 2, // アーカイブ済みのプログラムのみ取得
            },
            orderBy: {
                actualEndTime: "desc", // 実際の終了時刻の降順でソート
            },
            take: limit,
            skip: offset,
            select: programSelectQuery,
        });

        return c.json({ programs: dbPrograms, total: dbPrograms.length }, 200);
    } catch (error) {
        console.error("Error fetching archives programs:", error);
        return c.json({ message: "Internal Server Error" }, 500);
    }
};
