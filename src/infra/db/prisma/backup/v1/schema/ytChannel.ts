import { optional, t, TypeInfer } from "../../utils";

export const BYtChannelV1Scheme = {
    id: t("number"),
    channelId: t("string"),
    customUrl: t("string"),
    talentId: optional(t("number")),
    title: t("string"),
    icon: t("string"),
    bannerExternalUrl: optional(t("string")),
    url: t("string"),
    subscriberCount: t("number"),
    callbackUrl: t("string"),
    createdAt: t("date"),
    updatedAt: t("date"),
};

export type BYtChannelV1 = TypeInfer<typeof BYtChannelV1Scheme>;
