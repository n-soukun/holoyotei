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

        const livePrograms = await prisma.program.findMany({
            where: {
                status: 1,
                concurrentViewers: {
                    not: null,
                },
            },
            orderBy: [
                {
                    concurrentViewers: "desc",
                },
                {
                    id: "asc",
                },
            ],
            take: limit,
            select: programSelectQuery,
        });

        const memberOnlyPrograms = await prisma.program.findMany({
            where: {
                status: 1,
                concurrentViewers: null,
            },
            orderBy: [
                {
                    scheduledStartTime: "asc",
                },
                {
                    id: "asc",
                },
            ],
            take: limit - livePrograms.length,
            select: programSelectQuery,
        });

        const scheduledPrograms = await prisma.program.findMany({
            where: {
                status: 0,
            },
            orderBy: [
                {
                    scheduledStartTime: "asc",
                },
                {
                    id: "asc",
                },
            ],
            take: limit - livePrograms.length - memberOnlyPrograms.length,
            select: programSelectQuery,
        });

        const dbPrograms = [...livePrograms, ...memberOnlyPrograms, ...scheduledPrograms].slice(offset, offset + limit);

        return c.json({ programs: dbPrograms, total: dbPrograms.length }, 200);
    } catch (error) {
        console.error("Error fetching recomended programs:", error);
        return c.json({ message: "Internal Server Error" }, 500);
    }
};
