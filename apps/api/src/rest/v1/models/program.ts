import { z } from "@hono/zod-openapi";

export const programSchema = z.object({
    id: z.number().int().openapi({
        example: 1,
    }),
    videoId: z.string().openapi({
        example: "dQw4w9WgXcQ",
    }),
    title: z.string().openapi({
        example: "Sample Program Title",
    }),
    url: z.string().url().openapi({
        example: "https://www.example.com/program/dQw4w9WgXcQ",
    }),
    thumbnail: z.string().url().openapi({
        example: "https://www.example.com/thumbnails/dQw4w9WgXcQ.jpg",
    }),
    status: z.number().int().openapi({
        example: 1,
    }),
    platform: z.string().openapi({
        example: "YouTube",
        description: "YouTube, Twitch, TwitCasting",
    }),
    scheduledStartTime: z.date().openapi({
        example: "2024-01-01T12:00:00Z",
    }),
    scheduledEndTime: z.date().nullable().openapi({
        example: "2024-01-01T13:00:00Z",
    }),
    actualStartTime: z.date().nullable().openapi({
        example: "2024-01-01T12:05:00Z",
    }),
    actualEndTime: z.date().nullable().openapi({
        example: "2024-01-01T13:10:00Z",
    }),
    concurrentViewers: z.number().int().nullable().openapi({
        example: 1500,
    }),
    viewCount: z.number().int().nullable().openapi({
        example: 25000,
    }),
    duration: z.number().int().nullable().openapi({
        example: 3600,
    }),
    isEmbeddable: z.boolean().openapi({
        example: true,
    }),
    talentId: z.number().int().nullable().openapi({
        example: 42,
    }),
});

export const programSelectQuery = {
    id: true,
    videoId: true,
    title: true,
    url: true,
    thumbnail: true,
    status: true,
    platform: true,
    scheduledStartTime: true,
    scheduledEndTime: true,
    actualStartTime: true,
    actualEndTime: true,
    concurrentViewers: true,
    viewCount: true,
    duration: true,
    isEmbeddable: true,
    talentId: true,
};

export const getProgramsListParamsSchema = z.object({
    offset: z.coerce.number().int().min(0).optional().default(0).openapi({
        description: "Number of items to skip",
        example: 0,
    }),
    limit: z.coerce.number().int().min(1).max(50).optional().default(50).openapi({
        description: "Maximum number of items to return",
        example: 50,
    }),
});

export const programsListSchema = z.object({
    programs: programSchema.array(),
    total: z.number().int().openapi({
        example: 100,
    }),
});
