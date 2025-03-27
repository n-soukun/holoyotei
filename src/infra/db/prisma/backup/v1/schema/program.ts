import { arr, optional, t, TypeInfer } from "../../utils";

export const BProgramV1Scheme = {
    id: t("number"),
    videoId: t("string"),
    title: t("string"),
    description: t("string"),
    url: t("string"),
    thumbnail: t("string"),
    status: t("number"),
    platform: t("string"),
    scheduledStartTime: t("date"),
    scheduledEndTime: optional(t("date")),
    actualStartTime: optional(t("date")),
    actualEndTime: optional(t("date")),
    concurrentViewers: optional(t("number")),
    viewCount: optional(t("number")),
    duration: optional(t("number")),
    talentId: optional(t("number")),
    colaboTalents: arr([(v: { id: number }) => v.id.toString(), (v: string) => ({ id: parseInt(v) })]),
    createdAt: t("date"),
    updatedAt: t("date"),
};

export type BProgramV1 = TypeInfer<typeof BProgramV1Scheme>;
