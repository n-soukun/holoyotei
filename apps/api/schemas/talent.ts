import z from "zod";
import { programScheme } from "./program";
import { ytChannelScheme } from "./ytChannel";

export const talentScheme = z.object({
    id: z.number(),
    nameJp: z.string(),
    nameEn: z.string(),
    icon: z.string(),
    birthday: z.date(),
    debut: z.date(),
    youtubeSubscribers: z.number(),
    createdAt: z.date(),
    updatedAt: z.date(),
});

export const talentWithRelationsScheme = talentScheme.extend({
    programs: z.array(z.lazy(() => programScheme)),
    colaboPrograms: z.array(z.lazy(() => programScheme)),
    ytChannels: z.array(z.lazy(() => ytChannelScheme)),
});

export const getTalentListQueryScheme = z.object({
    id: z.string().optional(),
    take: z.coerce.number().optional(),
    skip: z.coerce.number().default(0),
    cursor: z.coerce.number().optional(),
    isGroup: z
        .union([z.literal("true"), z.literal("false")])
        .transform((s) => (s === "true" ? true : s === "false" ? false : undefined))
        .optional(),
    incloudGraduated: z
        .union([z.literal("true"), z.literal("false")])
        .default("false")
        .transform((s) => (s === "true" ? true : s === "false" ? false : undefined)),
    order: z.union([z.literal("asc"), z.literal("desc")]).optional(),
    orderBy: z.literal("youtubeSubscribers").optional(),
    type: z
        .union([z.literal("normal"), z.literal("relation")])
        .optional()
        .default("normal"),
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
