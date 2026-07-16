import { EntityType } from "../entities/base.js";
import { CreateSavedEntityDTO } from "./base.js";

export type CreateUnsavedWebPushSubscriptionDTO = {
    endpoint: string;
    p256dh: string;
    auth: string;
    userId: string;
};

export type CreateSavedWebPushSubscriptionDTO = CreateUnsavedWebPushSubscriptionDTO & CreateSavedEntityDTO;

export type CreateWebPushSubscriptionDTO<T extends EntityType = EntityType> = T extends "saved"
    ? CreateSavedWebPushSubscriptionDTO
    : CreateUnsavedWebPushSubscriptionDTO;

export type UpdateWebPushSubscriptionDTO = Partial<CreateUnsavedWebPushSubscriptionDTO>;
