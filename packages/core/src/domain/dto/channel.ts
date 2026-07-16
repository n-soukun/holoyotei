import { EntityType } from "../entities/base.js";
import { CreateSavedEntityDTO } from "./base.js";

export type CreateUnsavedChannelDTO = {
    channelId: string;
    customUrl: string;
    talentId?: number | null;
    title: string;
    icon: string;
    bannerExternalUrl?: string | null;
    url: string;
    subscriberCount: number;
    callbackUrl: string;
    platform?: string;
};

export type CreateSavedChannelDTO = CreateUnsavedChannelDTO & CreateSavedEntityDTO;

export type CreateChannelDTO<T extends EntityType = EntityType> = T extends "saved"
    ? CreateSavedChannelDTO
    : CreateUnsavedChannelDTO;

export type UpdateChannelDTO = Partial<CreateUnsavedChannelDTO>;
