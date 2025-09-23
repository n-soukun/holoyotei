import { AnyCreateEntityDTO, BaseEntity, type EntityState, type SaveEntityDTO } from "../base/Entity";
import type { CreateYTChannelDTO } from "../dtos/ytChannel/CreateYTChannelDTO";
import { UpdateYTChannelDTO } from "../dtos/ytChannel/UpdateYTChannelDTO";
import { Talent } from "./Talent";

export class YouTubeChannel<Saved extends EntityState = EntityState> extends BaseEntity<Saved> {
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

    constructor(channel: CreateYTChannelDTO<Saved>) {
        super(channel);
        this.channelId = channel.channelId;
        this.customUrl = channel.customUrl;
        this.talentId = channel.talentId;
        this.title = channel.title;
        this.icon = channel.icon;
        this.bannerExternalUrl = channel.bannerExternalUrl;
        this.url = channel.url;
        this.subscriberCount = channel.subscriberCount;
        this.callbackUrl = channel.callbackUrl;
        this.talent = channel.talent ?? null;
    }

    update(data: Partial<UpdateYTChannelDTO>): YouTubeChannel<Saved> {
        const createData: CreateYTChannelDTO<Saved> = {
            ...this.getCreateData(),
            ...data,
        };

        return new YouTubeChannel(createData);
    }

    save(data: SaveEntityDTO<Saved>): YouTubeChannel<"saved"> {
        if (!this.isSaved() && !("id" in data && "createdAt" in data)) {
            throw new Error("id and createdAt are required to save the entity");
        }

        return new YouTubeChannel({
            ...this.getCreateData(),
            ...data,
        } as CreateYTChannelDTO<"saved">);
    }

    isSaved(): this is YouTubeChannel<"saved"> {
        return this.id !== null;
    }

    private getCreateData(): CreateYTChannelDTO<Saved> {
        let createData: AnyCreateEntityDTO = {
            channelId: this.channelId,
            customUrl: this.customUrl,
            talentId: this.talentId,
            title: this.title,
            icon: this.icon,
            bannerExternalUrl: this.bannerExternalUrl,
            url: this.url,
            subscriberCount: this.subscriberCount,
            callbackUrl: this.callbackUrl,
            talent: this.talent,
        };

        if (this.isSaved()) {
            createData = {
                ...createData,
                id: this.id,
                createdAt: this.createdAt,
                updatedAt: this.updatedAt,
            };
        }

        return createData as CreateYTChannelDTO<Saved>;
    }
}
