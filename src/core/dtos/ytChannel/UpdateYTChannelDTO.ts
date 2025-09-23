import { Talent } from "../../entities/Talent";

export type UpdateYTChannelDTO = {
    channelId: string;
    customUrl: string;
    talentId: number | null;
    title: string;
    icon: string;
    bannerExternalUrl: string | null;
    url: string;
    subscriberCount: number;
    callbackUrl: string;
    talent: Talent | null;
};
