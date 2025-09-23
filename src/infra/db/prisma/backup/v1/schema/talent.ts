import { optional, t, TypeInfer } from "../../utils";

export const BTalentV1Scheme = {
    id: t("number"),
    nameJp: t("string"),
    nameEn: t("string"),
    birthday: t("date"),
    debut: t("date"),
    icon: t("string"),
    youtubeSubscribers: t("number"),
    isGraduated: t("boolean"),
    isGroup: t("boolean"),
    createdAt: t("date"),
    updatedAt: t("date"),
    activeScore: optional(t("number")),
};

export type BTalentV1 = TypeInfer<typeof BTalentV1Scheme>;
