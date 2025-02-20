import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";

import { Hono } from "hono";
import { describeRoute } from "hono-openapi";
import { resolver, validator as zValidator } from "hono-openapi/zod";
import {
    getProgramFeedContentScheme,
    getProgramListContentScheme,
    getProgramListQueryScheme,
} from "../schemas/program";
import { cacheStore } from "@/infra/db/keyv/cache";

const programs = new Hono();

const prisma = createPrismaClient();
const programsRepo = new ProgramsRepository(prisma);

programs.get(
    "/",
    describeRoute({
        description: "Get a list of programs",
        responses: {
            200: {
                description: "Success",
                content: {
                    "application/json": {
                        schema: resolver(getProgramListContentScheme),
                    },
                },
            },
        },
    }),
    zValidator("query", getProgramListQueryScheme),
    async (c) => {
        const cacheKey = c.req.url;
        const cache = await cacheStore.get<string>(cacheKey);
        if (cache) {
            return c.json(JSON.parse(cache));
        }
        const { take, skip, cursor, status, order, orderBy } = c.req.valid("query");
        const programs = await programsRepo.findMany(
            {
                take,
                skip,
                cursor,
                status,
                order,
                orderBy,
            },
            "relation"
        );

        const responseData = {
            programs,
            size: programs.length,
        };

        cacheStore.set(cacheKey, JSON.stringify(responseData));

        return c.json({
            programs: programs,
            size: programs.length,
        });
    }
);

programs.get(
    "/feed",
    describeRoute({
        description: "Get a list of programs feed",
        responses: {
            200: {
                description: "Success",
                content: {
                    "application/json": {
                        schema: resolver(getProgramFeedContentScheme),
                    },
                },
            },
        },
    }),
    async (c) => {
        const cacheKey = c.req.url;
        const cache = await cacheStore.get<string>(cacheKey);
        if (cache) {
            return c.json(JSON.parse(cache));
        }

        const now = new Date();
        const oneWeekLater = new Date();
        oneWeekLater.setDate(now.getDate() + 7);
        const liveAndScheduledPrograms = await prisma.program.findMany({
            where: {
                status: {
                    in: [0, 1],
                },
                scheduledStartTime: {
                    lte: oneWeekLater,
                },
            },
            include: {
                talent: true,
                colaboTalents: true,
            },
            orderBy: {
                scheduledStartTime: "asc",
            },
        });
        const livePrograms = liveAndScheduledPrograms.filter((program) => program.status === 1);
        const scheduledPrograms = liveAndScheduledPrograms.filter((program) => program.status === 0);

        const endedPrograms = await prisma.program.findMany({
            where: {
                status: 2,
            },
            include: {
                talent: true,
                colaboTalents: true,
            },
            orderBy: {
                actualEndTime: "desc",
            },
            take: 5,
        });

        // 生放送中の同時接続数が多い3つをhotProgramsに追加
        // 足りない場合は一番放送時間が近い番組で埋める
        const hotPrograms = livePrograms
            .toSorted((a, b) => (b.concurrentViewers ?? 0) - (a.concurrentViewers ?? 0))
            .slice(0, 3);
        if (hotPrograms.length < 3) {
            const fillCount = 3 - hotPrograms.length;
            const fillPrograms = scheduledPrograms.slice(0, fillCount);
            hotPrograms.push(...fillPrograms);
        }

        const responseData = {
            programs: {
                live: livePrograms,
                scheduled: scheduledPrograms,
                ended: endedPrograms,
                hot: hotPrograms,
            },
        };

        cacheStore.set(cacheKey, JSON.stringify(responseData));

        return c.json(responseData);
    }
);

export default programs;
