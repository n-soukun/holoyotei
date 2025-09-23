import type { CreateEntityDTO, EntityState } from "../../base/Entity";
import { Talent } from "../../entities/Talent";

export type CreateYTChannelDTO<Saved extends EntityState = EntityState> = CreateEntityDTO<Saved> & {
    channelId: string;
    customUrl: string;
    talentId: number | null;
    title: string;
    icon: string;
    bannerExternalUrl: string | null;
    url: string;
    subscriberCount: number;
    callbackUrl: string;
    talent?: Talent | null;
};

export type AnyCreateYTChannelDTO = CreateYTChannelDTO<any>;
