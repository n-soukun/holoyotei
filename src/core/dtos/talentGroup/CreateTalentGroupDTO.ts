import type { CreateEntityDTO, EntityState } from "../../base/Entity";
import { Talent } from "@/core/entities/Talent";

export type CreateTalentGroupDTO<Saved extends EntityState = EntityState> = CreateEntityDTO<Saved> & {
    name: string;
    icon: string;
    talents?: Talent[] | null;
};

export type AnyCreateTalentGroupDTO = CreateTalentGroupDTO<any>;
