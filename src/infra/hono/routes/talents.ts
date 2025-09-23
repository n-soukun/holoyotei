import { createPrismaClient } from "@/infra/db/prisma";
import { TalentsRepository } from "@/infra/db/prisma/repositories/TalentsRepository";
import { Hono } from "hono";
import { describeRoute } from "hono-openapi";
import { resolver, validator as zValidator } from "hono-openapi/zod";
import { getTalentListContentScheme, getTalentListQueryScheme } from "../schemas/talent";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";
import { cacheStore } from "@/infra/db/keyv/cache";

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
        const cacheKey = c.req.url;
        const cache = await cacheStore.get<string>(cacheKey);
        if (cache) {
            return c.json(JSON.parse(cache));
        }

        const { id: _id, take, skip, cursor, isGroup, incloudGraduated, order, orderBy, type } = c.req.valid("query");

        const id = _id
            ? Number.isInteger(_id)
                ? parseInt(_id, 10)
                : _id
                      .split(",")
                      .map((id) => parseInt(id, 10))
                      .filter((id) => !Number.isNaN(id))
            : undefined;

        const talents = await talentsRepo.findMany({
            id,
            take,
            skip,
            cursor,
            isGroup,
            isGraduated: !incloudGraduated ? false : undefined,
            order,
            orderBy,
            programs: type === "relation" ? true : undefined,
            colaboPrograms: type === "relation" ? true : undefined,
            ytChannels: type === "relation" ? true : undefined,
            talentGroups: type === "relation" ? true : undefined,
        });

        const responseData = {
            talents,
            size: talents.length,
        };

        cacheStore.set(cacheKey, JSON.stringify(responseData));

        return c.json(responseData);
    }
);

export default talents;
