import { EntityType } from "../../base/Entity";
import { Talent } from "@/core/entities/Talent";

export type UpdateNormalTalentGroupDTO = {
    name: string;
    icon: string;
};

export type UpdateRelationTalentGroupDTO = {
    talents: Talent[];
};

export type UpdateTalentGroupDTO<Type extends EntityType = EntityType> = Type extends "normal"
    ? UpdateNormalTalentGroupDTO
    : Type extends "relation"
    ? UpdateNormalTalentGroupDTO & UpdateRelationTalentGroupDTO
    : never;
