import { z } from "@hono/zod-openapi";

export const errorSchema = z
    .object({
        message: z.string().openapi({
            example: "An error occurred",
        }),
    })
    .openapi({
        description: "Error response schema",
    });
