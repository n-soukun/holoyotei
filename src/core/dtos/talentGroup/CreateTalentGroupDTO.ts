import type { CreateEntityDTO, EntityState, EntityType } from "../../base/Entity";
import { Talent } from "@/core/entities/Talent";

export type CreateNoramlTalentGroupDTO = {
    name: string;
    icon: string;
};

export type CreateRelationTalentGroupDTO = {
    talents: Talent[];
};

export type CreateTalentGroupDTO<
    Saved extends EntityState = EntityState,
    Type extends EntityType = EntityType
> = Type extends "normal"
    ? CreateEntityDTO<Saved> & CreateNoramlTalentGroupDTO
    : Type extends "relation"
    ? CreateEntityDTO<Saved> & CreateNoramlTalentGroupDTO & CreateRelationTalentGroupDTO
    : never;

export type AnyCreateTalentGroupDTO =
    | CreateTalentGroupDTO<"saved", "normal">
    | CreateTalentGroupDTO<"unsaved", "normal">
    | CreateTalentGroupDTO<"saved", "relation">
    | CreateTalentGroupDTO<"unsaved", "relation">;
