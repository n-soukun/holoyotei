import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";

import { Hono } from "hono";
import { describeRoute } from "hono-openapi";
import { resolver, validator as zValidator } from "hono-openapi/zod";
import { getProgramListContentScheme, getProgramListQueryScheme, programScheme } from "../schemas/program";
// import { cacheStore } from "@/infra/db/keyv/cache";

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
        // const cacheKey = c.req.url;
        // const cache = await cacheStore.get<string>(cacheKey);
        // if (cache) {
        //     return c.json(JSON.parse(cache));
        // }
        const { take, skip, cursor, status, order, orderBy } = c.req.valid("query");
        const programs = await programsRepo.findMany({
            take,
            skip,
            cursor,
            status,
            order,
            orderBy,
            talent: true,
            colaboTalents: true,
        });

        const programsSize = await programsRepo.count({ status });

        const responseData = {
            programs,
            size: programsSize,
        };

        // cacheStore.set(cacheKey, JSON.stringify(responseData));

        return c.json(responseData);
    }
);

programs.get(
    "/:id",
    describeRoute({
        description: "Get a program",
        responses: {
            200: {
                description: "Success",
                content: {
                    "application/json": {
                        schema: resolver(programScheme),
                    },
                },
            },
        },
    }),
    async (c) => {
        const id = parseInt(c.req.param("id"));

        if (Number.isNaN(id)) {
            return c.json({ message: "Bad Request" }, 400);
        }

        const program = await programsRepo.findById(id, {
            talent: true,
            colaboTalents: true,
        });

        if (!program) {
            return c.json({ message: "Not Found" }, 404);
        } else {
            return c.json(program);
        }
    }
);

export default programs;
