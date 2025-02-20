import { EntityType } from "@/core/base/Entity";
import type { YouTubeChannel } from "@/core/entities/YouTubeChannel";

export interface YTChannelsFindManyOptions {
    id?: number | number[];
    customUrl?: string | string[];
    cursor?: number;
    take?: number;
    skip?: number;
}

export interface IYTChannelsRepository {
    findById<Type extends EntityType = EntityType>(
        id: number,
        type?: Type
    ): Promise<YouTubeChannel<"saved", Type> | null>;
    findByChannelId<Type extends EntityType = EntityType>(
        channelId: string,
        type?: Type
    ): Promise<YouTubeChannel<"saved", Type> | null>;
    findMany<Type extends EntityType>(
        option: YTChannelsFindManyOptions,
        type?: Type
    ): Promise<YouTubeChannel<"saved", Type>[]>;
    save<Type extends EntityType>(IYTChannel: YouTubeChannel<any, Type>): Promise<YouTubeChannel<"saved", Type>>;
    delete(id: number): Promise<void>;
}
