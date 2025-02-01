import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";

import { Hono } from "hono";
import { describeRoute } from "hono-openapi";
import { resolver, validator as zValidator } from "hono-openapi/zod";
import { getProgramListContentScheme, getProgramListQueryScheme } from "../schemas/program";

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

        return c.json({
            programs: programs,
            size: programs.length,
        });
    }
);

export default programs;
