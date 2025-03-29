import {
    AnyCreateEntityDTO,
    BaseEntity,
    EntityType,
    EntityTypeReducer,
    type EntityState,
    type IBaseEntity,
    type SaveEntityDTO,
} from "../base/Entity";
import type { CreateYTChannelDTO } from "../dtos/ytChannel/CreateYTChannelDTO";
import { UpdateYTChannelDTO } from "../dtos/ytChannel/UpdateYTChannelDTO";
import { Talent } from "./Talent";

export class YouTubeChannel<
    Saved extends EntityState = EntityState,
    Type extends EntityType = EntityType
> extends BaseEntity<Saved> {
    channelId: string;
    customUrl: string;
    talentId: number | null;
    title: string;
    icon: string;
    bannerExternalUrl: string | null;
    url: string;
    subscriberCount: number;
    callbackUrl: string;
    talent: EntityTypeReducer<Type, Talent<EntityState, "normal">, null>;

    constructor(channel: CreateYTChannelDTO<Saved, Type>) {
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
        if ("talent" in channel) {
            this.talent = channel.talent as EntityTypeReducer<Type, Talent<EntityState, "normal">, null>;
        } else {
            this.talent = null as EntityTypeReducer<Type, Talent<EntityState, "normal">, null>;
        }
    }

    update(data: Partial<UpdateYTChannelDTO<Type>>): YouTubeChannel<Saved, Type> {
        const createData: CreateYTChannelDTO<Saved, Type> = {
            ...this.getCreateData(),
            ...data,
        };

        return new YouTubeChannel(createData);
    }

    save(data: SaveEntityDTO<Saved>): YouTubeChannel<"saved", Type> {
        if (!this.isSaved() && !("id" in data && "createdAt" in data)) {
            throw new Error("id and createdAt are required to save the entity");
        }

        return new YouTubeChannel({
            ...this.getCreateData(),
            ...data,
        } as CreateYTChannelDTO<"saved", Type>);
    }

    isSaved(): this is YouTubeChannel<"saved", Type> {
        return this.id !== null;
    }

    isRelational(): this is YouTubeChannel<Saved, "relation"> {
        return this.talent !== null;
    }

    private getCreateData(): CreateYTChannelDTO<Saved, Type> {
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
        };

        if (this.isSaved()) {
            createData = {
                ...createData,
                id: this.id,
                createdAt: this.createdAt,
                updatedAt: this.updatedAt,
            };
        }

        if (this.talent !== null) {
            createData = {
                ...createData,
                talent: this.talent,
            };
        }

        return createData as CreateYTChannelDTO<Saved, Type>;
    }
}
