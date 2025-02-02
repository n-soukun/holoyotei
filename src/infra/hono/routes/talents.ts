import { createPrismaClient } from "@/infra/db/prisma";
import { TalentsRepository } from "@/infra/db/prisma/repositories/TalentsRepository";
import { Hono } from "hono";
import { describeRoute } from "hono-openapi";
import { resolver, validator as zValidator } from "hono-openapi/zod";
import {
    getRecommendTalentListQueryScheme,
    getRecommendTalentListContentScheme,
    getTalentListContentScheme,
    getTalentListQueryScheme,
} from "../schemas/talent";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";

const talents = new Hono();

const prisma = createPrismaClient();
const talentsRepo = new TalentsRepository(prisma);
const programsRepo = new ProgramsRepository(prisma);

talents.get(
    "/",
    describeRoute({
        description: "Get a list of talents",
        responses: {
            200: {
                description: "Success",
                content: {
                    "application/json": {
                        schema: resolver(getTalentListContentScheme),
                    },
                },
            },
        },
    }),
    zValidator("query", getTalentListQueryScheme),
    async (c) => {
        const { take, skip, cursor, isGroup, incloudGraduated, order, orderBy } = c.req.valid("query");
        const talents = await talentsRepo.findMany(
            {
                take,
                skip,
                cursor,
                isGroup,
                isGraduated: incloudGraduated ? !incloudGraduated : undefined,
                order,
                orderBy,
            },
            "relation"
        );

        return c.json({
            talents: talents,
            size: talents.length,
        });
    }
);

talents.get(
    "/recommend",
    describeRoute({
        description: "Get a list of recommended talents",
        responses: {
            200: {
                description: "Success",
                content: {
                    "application/json": {
                        schema: resolver(getRecommendTalentListContentScheme),
                    },
                },
            },
        },
    }),
    zValidator("query", getRecommendTalentListQueryScheme),
    async (c) => {
        const { myOshiIds } = c.req.valid("query");
        const myOshiIdList = myOshiIds?.split(",").map((id) => parseInt(id, 10));

        const programs = await programsRepo.findMany(
            {
                take: 15,
                orderBy: "concurrentViewers",
                order: "desc",
                status: 1,
            },
            "relation"
        );

        const liveTalents = programs
            .map((program) => {
                const newProgram = { ...program, talents: null };
                return {
                    ...program.talents[0],
                    programs: [newProgram],
                };
            })
            .flat()
            .filter((talent) => !myOshiIdList?.includes(talent.id ?? -1));

        const famousTalentsExcloudIds = [...liveTalents.map((t) => t.id!), ...(myOshiIdList ?? [])];
        const famousTalents = await talentsRepo.findMany(
            {
                take: 15,
                excludeIds: famousTalentsExcloudIds.length ? famousTalentsExcloudIds : undefined,
                orderBy: "youtubeSubscribers",
                order: "desc",
                programs: {
                    status: 1,
                },
                isGroup: false,
                isGraduated: false,
            },
            "relation"
        );

        const talents = [...liveTalents, ...famousTalents].slice(0, 15);

        if (myOshiIdList) {
            const oshiTalents = await talentsRepo.findMany(
                {
                    id: myOshiIdList,
                    programs: {
                        status: 1,
                    },
                },
                "relation"
            );

            // myOshiを入力のID順に並び替える
            const sortedOshiTalents = myOshiIdList.map((id) => oshiTalents.find((talent) => talent.id === id));

            return c.json({
                myOshi: sortedOshiTalents,
                recommended: talents,
                size: talents.length + sortedOshiTalents.length,
            });
        }

        return c.json({
            myOshi: [],
            recommended: talents,
            size: talents.length,
        });
    }
);

export default talents;
