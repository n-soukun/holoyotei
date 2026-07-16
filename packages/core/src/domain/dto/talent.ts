import { EntityType } from "../entities/base.js";
import { CreateSavedEntityDTO } from "./base.js";

export type CreateUnsavedTalentDTO = {
    nameJp: string;
    nameEn: string;
    birthday: Date;
    debut: Date;
    icon: string;
    banner?: string | null;
    youtubeChannelUrl?: string | null;
    youtubeSubscribers?: number;
    isGraduated?: boolean;
    isGroup?: boolean;
};

export type CreateSavedTalentDTO = CreateUnsavedTalentDTO & CreateSavedEntityDTO;

export type CreateTalentDTO<T extends EntityType = EntityType> = T extends "saved"
    ? CreateSavedTalentDTO
    : CreateUnsavedTalentDTO;

export type UpdateTalentDTO = Partial<CreateUnsavedTalentDTO>;
