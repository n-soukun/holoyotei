import z from "zod";
import { talentScheme } from "./talent";

export const ytChannelScheme = z.object({
    id: z.number(),
    channelId: z.string(),
    customUrl: z.string(),
    talentId: z.number().nullable(),
    title: z.string(),
    icon: z.string(),
    url: z.string(),
    subscriberCount: z.number(),
    callbackUrl: z.string(),
    createdAt: z.date(),
    updatedAt: z.date(),
});

export const ytChannelWithRelationsScheme = ytChannelScheme.extend({
    talent: z.lazy(() => talentScheme).nullable(),
});
