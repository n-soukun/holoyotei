import { z } from "@hono/zod-openapi";

export const talentSchema = z.object({
    id: z.number().int().openapi({
        example: 1,
    }),
    nameJp: z.string().openapi({
        example: "ホロよてい",
    }),
    nameEn: z.string().nullable().openapi({
        example: "holoyotei",
    }),
    icon: z.url().openapi({
        example: "https://www.example.com/icons/holoyotei.jpg",
    }),
});

export const talentSelectQuery = {
    id: true,
    nameJp: true,
    nameEn: true,
    icon: true,
};

export const getTalentsListParamsSchema = z.object({
    offset: z.coerce.number().int().min(0).optional().default(0).openapi({
        description: "Number of items to skip",
        example: 0,
    }),
    limit: z.coerce.number().int().min(1).max(50).optional().default(50).openapi({
        description: "Maximum number of items to return",
        example: 50,
    }),
});

export const talentsListSchema = z.object({
    talents: talentSchema.array(),
    total: z.number().int().openapi({
        example: 100,
    }),
});
