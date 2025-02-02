import z from "zod";
import { programScheme } from "./program";
import { ytChannelScheme } from "./ytChannel";

export const talentScheme = z.object({
    id: z.number(),
    name: z.string(),
    icon: z.string(),
    youtubeSubscribers: z.number(),
    createdAt: z.date(),
    updatedAt: z.date(),
});

export const talentWithRelationsScheme = talentScheme.extend({
    programs: z.array(z.lazy(() => programScheme)),
    ytChannels: z.array(z.lazy(() => ytChannelScheme)),
});

export const getTalentListQueryScheme = z.object({
    take: z.coerce.number().default(20),
    skip: z.coerce.number().default(0),
    cursor: z.coerce.number().optional(),
    isGroup: z.coerce.boolean().optional(),
    incloudGraduated: z.coerce.boolean().default(false),
    order: z.union([z.literal("asc"), z.literal("desc")]).optional(),
    orderBy: z.literal("youtubeSubscribers").optional(),
});

export const getTalentListContentScheme = z.object({
    talents: z.array(talentWithRelationsScheme),
    size: z.number(),
});

export const getRecommendTalentListQueryScheme = z.object({
    myOshiIds: z.string().optional(),
});

export const getRecommendTalentListContentScheme = z.object({
    myOshi: z.array(talentWithRelationsScheme),
    recommended: z.array(talentWithRelationsScheme),
    size: z.number(),
});
