import { EntityType } from "../entities/base.js";
import { CreateSavedEntityDTO } from "./base.js";

export type CreateUnsavedWebPushTopicDTO = {
    topic: string;
};

export type CreateSavedWebPushTopicDTO = CreateUnsavedWebPushTopicDTO & CreateSavedEntityDTO;

export type CreateWebPushTopicDTO<T extends EntityType = EntityType> = T extends "saved"
    ? CreateSavedWebPushTopicDTO
    : CreateUnsavedWebPushTopicDTO;

export type UpdateWebPushTopicDTO = Partial<CreateUnsavedWebPushTopicDTO>;
