import { arr, t, TypeInfer } from "../../utils";

export const BTalentGroupV1Scheme = {
    id: t("number"),
    name: t("string"),
    icon: t("string"),
    talents: arr([(v: { id: number }) => v.id.toString(), (v: string) => ({ id: parseInt(v) })]),
    createdAt: t("date"),
    updatedAt: t("date"),
};

export type BTalentGroupV1 = TypeInfer<typeof BTalentGroupV1Scheme>;
