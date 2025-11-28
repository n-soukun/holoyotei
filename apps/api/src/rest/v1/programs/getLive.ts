import { createRoute, type RouteHandler } from "@hono/zod-openapi";
import { getProgramsListParamsSchema, programSelectQuery, programsListSchema } from "../models/program.js";
import { errorSchema } from "../models/error.js";
import { prisma } from "../../../lib/prisma.js";

export const getLiveProgramsRoute = createRoute({
    path: "/live",
    method: "get",
    description: "Get currently live programs",
    tags: ["Programs"],
    request: {
        query: getProgramsListParamsSchema,
    },
    responses: {
        200: {
            description: "A list of currently live programs",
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

export const getLiveProgramsHandler: RouteHandler<typeof getLiveProgramsRoute, {}> = async (c) => {
    try {
        const offset = c.req.query("offset") ? parseInt(c.req.query("offset") as string, 10) : 0;
        const limit = c.req.query("limit") ? parseInt(c.req.query("limit") as string, 10) : 50;

        const dbPrograms = await prisma.program.findMany({
            where: {
                status: 1, // 配信中のプログラムのみ取得
            },
            orderBy: {
                scheduledStartTime: "desc", // 開始予定時刻の降順でソート
            },
            take: limit,
            skip: offset,
            select: programSelectQuery,
        });

        const total = await prisma.program.count({
            where: {
                status: 1,
            },
        });

        return c.json({ programs: dbPrograms, total }, 200);
    } catch (error) {
        console.error("Error fetching live programs:", error);
        return c.json({ message: "Internal Server Error" }, 500);
    }
};
