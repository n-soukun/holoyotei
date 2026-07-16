import { Entity, EntityType } from "./base.js";
import { CreateChannelDTO } from "../dto/channel.js";
import { CreateSavedEntityDTO } from "../dto/base.js";

export class YouTubeChannel<T extends EntityType = "unsaved"> extends Entity<T> {
    readonly channelId: string;
    readonly customUrl: string;
    readonly talentId?: number | null;
    readonly title: string;
    readonly icon: string;
    readonly bannerExternalUrl?: string | null;
    readonly url: string;
    readonly subscriberCount: number;
    readonly callbackUrl: string;
    readonly platform?: string;

    constructor(data: CreateChannelDTO<T>) {
        super(data);
        this.channelId = data.channelId;
        this.customUrl = data.customUrl;
        this.talentId = data.talentId ?? null;
        this.title = data.title;
        this.icon = data.icon;
        this.bannerExternalUrl = data.bannerExternalUrl ?? null;
        this.url = data.url;
        this.subscriberCount = data.subscriberCount;
        this.callbackUrl = data.callbackUrl;
        this.platform = data.platform ?? "YouTube";
    }

    save(data: CreateSavedEntityDTO): YouTubeChannel<"saved"> {
        const dto = {
            ...this,
            id: data.id,
            createdAt: data.createdAt,
            updatedAt: data.updatedAt,
        };
        return new YouTubeChannel<"saved">(dto);
    }

    update(data: Partial<CreateChannelDTO<T>>): YouTubeChannel<T> {
        const merged = { ...this, ...data } as CreateChannelDTO<T>;
        return new YouTubeChannel<T>(merged);
    }

    copy(): YouTubeChannel<T> {
        const data = { ...this } as CreateChannelDTO<T>;
        return new YouTubeChannel<T>(data);
    }
}
