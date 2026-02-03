import { createRoute, z, type RouteHandler } from "@hono/zod-openapi";
import { errorSchema } from "../models/error.js";
import { prisma } from "../../../lib/prisma.js";
import { programSchema, programSelectQuery } from "../models/program.js";

export const getProgramRoute = createRoute({
    path: "/{id}",
    method: "get",
    description: "Get program by ID",
    tags: ["Programs"],
    request: {
        params: z.object({
            id: z.coerce.number().int().min(1).openapi({
                description: "The ID of the program",
                example: 1,
            }),
        }),
    },
    responses: {
        200: {
            description: "A program object",
            content: {
                "application/json": {
                    schema: programSchema,
                },
            },
        },
        404: {
            description: "Program not found",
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

export const getProgramHandler: RouteHandler<typeof getProgramRoute, {}> = async (c) => {
    try {
        const id = parseInt(c.req.param("id"), 10);

        const dbProgram = await prisma.program.findUnique({
            where: {
                id: id,
            },
            select: programSelectQuery,
        });

        if (!dbProgram) {
            return c.json({ message: "Not found" }, 404);
        }

        return c.json(dbProgram, 200);
    } catch (error) {
        console.error("Error fetching program:", error);
        return c.json({ message: "Internal Server Error" }, 500);
    }
};
