import { createRoute, z, type RouteHandler } from "@hono/zod-openapi";
import { errorSchema } from "../models/error.js";
import { prisma } from "../../../lib/prisma.js";
import { talentSchema, talentSelectQuery } from "../models/talent.js";

export const getTalentRoute = createRoute({
    path: "/{id}",
    method: "get",
    description: "Get talent by ID",
    tags: ["Talents"],
    request: {
        params: z.object({
            id: z.coerce.number().int().min(1).openapi({
                description: "The ID of the talent",
                example: 1,
            }),
        }),
    },
    responses: {
        200: {
            description: "A talent object",
            content: {
                "application/json": {
                    schema: talentSchema,
                },
            },
        },
        404: {
            description: "Talent not found",
            content: {
                "application/json": {
                    schema: errorSchema,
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

export const getTalentHandler: RouteHandler<typeof getTalentRoute, {}> = async (c) => {
    try {
        const id = parseInt(c.req.param("id"), 10);

        const dbTalent = await prisma.talent.findUnique({
            where: {
                id: id,
            },
            select: talentSelectQuery,
        });

        if (!dbTalent) {
            return c.json({ message: "Talent not found" }, 404);
        }

        return c.json(dbTalent, 200);
    } catch (error) {
        console.error("Error fetching live programs:", error);
        return c.json({ message: "Internal Server Error" }, 500);
    }
};
