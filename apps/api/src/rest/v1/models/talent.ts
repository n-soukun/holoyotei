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
