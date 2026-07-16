import { EntityType } from "../entities/base.js";
import { CreateSavedEntityDTO } from "./base.js";

export type CreateUnsavedTalentGroupDTO = {
    name: string;
    icon: string;
};

export type CreateSavedTalentGroupDTO = CreateUnsavedTalentGroupDTO & CreateSavedEntityDTO;

export type CreateTalentGroupDTO<T extends EntityType = EntityType> = T extends "saved"
    ? CreateSavedTalentGroupDTO
    : CreateUnsavedTalentGroupDTO;

export type UpdateTalentGroupDTO = Partial<CreateUnsavedTalentGroupDTO>;
