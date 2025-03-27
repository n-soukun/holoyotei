import { EntityType } from "../../base/Entity";
import { Talent } from "../../entities/Talent";

export type UpdateNormalYTChannelDTO = {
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

export type UpdateRelationYTChannelDTO = {
    talent: Talent | null;
};

export type UpdateYTChannelDTO<Type extends EntityType = EntityType> = Type extends "normal"
    ? UpdateNormalYTChannelDTO
    : Type extends "relation"
    ? UpdateNormalYTChannelDTO & UpdateRelationYTChannelDTO
    : never;
