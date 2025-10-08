import z from "zod";
import { talentScheme } from "./talent";

export const programScheme = z.object({
    id: z.number(),
    videoId: z.string(),
    title: z.string(),
    description: z.string(),
    url: z.string(),
    thumbnail: z.string(),
    status: z.number().min(0).max(2),
    platform: z.string(),
    scheduledStartTime: z.date(),
    scheduledEndTime: z.date().nullable(),
    actualStartTime: z.date().nullable(),
    actualEndTime: z.date().nullable(),
    concurrentViewers: z.number().nullable(),
    viewCount: z.number().nullable(),
    duration: z.number().nullable(),
    createdAt: z.date(),
    updatedAt: z.date(),
});

export const programWithRelationsScheme = programScheme.extend({
    talent: z.lazy(() => talentScheme),
    colaboTalents: z.array(z.lazy(() => talentScheme)),
});

export const getProgramListQueryScheme = z.object({
    take: z.coerce.number().default(20),
    skip: z.coerce.number().default(0),
    cursor: z.coerce.number().optional(),
    status: z.coerce.number().min(0).max(2).optional(),
    order: z.union([z.literal("asc"), z.literal("desc")]).optional(),
    orderBy: z
        .union([
            z.literal("scheduledStartTime"),
            z.literal("actualStartTime"),
            z.literal("actualEndTime"),
            z.literal("concurrentViewers"),
            z.literal("viewCount"),
        ])
        .optional(),
});

export const getProgramListContentScheme = z.object({
    programs: z.array(programWithRelationsScheme),
    size: z.number(),
});

export const getProgramFeedContentScheme = z.object({
    programs: z.object({
        live: z.array(programWithRelationsScheme),
        scheduled: z.array(programWithRelationsScheme),
        ended: z.array(programWithRelationsScheme),
        hot: z.array(programWithRelationsScheme),
    }),
});
