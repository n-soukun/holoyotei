import { EntityType } from "../entities/base.js";
import { CreateSavedEntityDTO } from "./base.js";

export type CreateUnsavedUserDTO = {
    id?: string; // for unsaved may be omitted
    email: string;
    name?: string | null;
    icon?: string | null;
    locale?: string | null;
    theme?: string | null;
    notificationGerira?: boolean;
    notificationGeriraMode?: string;
    notificationMyoshiStartProgram?: boolean;
    notificationMyoshiCreateProgram?: boolean;
};

export type CreateSavedUserDTO = CreateUnsavedUserDTO & CreateSavedEntityDTO;

export type CreateUserDTO<T extends EntityType = EntityType> = T extends "saved"
    ? CreateSavedUserDTO
    : CreateUnsavedUserDTO;

export type UpdateUserDTO = Partial<CreateUnsavedUserDTO>;
