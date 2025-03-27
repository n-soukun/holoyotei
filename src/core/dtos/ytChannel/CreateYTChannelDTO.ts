import type { CreateEntityDTO, EntityState, EntityType } from "../../base/Entity";
import { Talent } from "../../entities/Talent";

export type CreateNormalYTChannelDTO = {
    channelId: string;
    customUrl: string;
    talentId: number | null;
    title: string;
    icon: string;
    bannerExternalUrl: string | null;
    url: string;
    subscriberCount: number;
    callbackUrl: string;
};

export type CreateRelationYTChannelDTO = {
    talent: Talent | null;
};

export type CreateYTChannelDTO<
    Saved extends EntityState = EntityState,
    Type extends EntityType = EntityType
> = Type extends "normal"
    ? CreateEntityDTO<Saved> & CreateNormalYTChannelDTO
    : Type extends "relation"
    ? CreateEntityDTO<Saved> & CreateNormalYTChannelDTO & CreateRelationYTChannelDTO
    : never;

export type AnyCreateYTChannelDTO =
    | CreateYTChannelDTO<"saved", "normal">
    | CreateYTChannelDTO<"unsaved", "normal">
    | CreateYTChannelDTO<"saved", "relation">
    | CreateYTChannelDTO<"unsaved", "relation">;
