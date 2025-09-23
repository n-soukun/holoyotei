import { Talent } from "@/core/entities/Talent";

export type UpdateTalentGroupDTO = {
    name: string;
    icon: string;
    talents: Talent[] | null;
};
