import type { YouTubeChannel } from "@/core/entities/YouTubeChannel";
import { TalentsFindByIdOptions } from "./ITalentsRepository";

export interface YTChannelsRelationOptions {
    talent?: TalentsFindByIdOptions | boolean;
}

export interface YTChannelsFindByIdOptions extends YTChannelsRelationOptions {}

export interface YTChannelsFindManyOptions extends YTChannelsRelationOptions {
    id?: number | number[];
    customUrl?: string | string[];
    cursor?: number;
    take?: number;
    skip?: number;
}

export interface IYTChannelsRepository {
    findById(id: number, option?: YTChannelsRelationOptions): Promise<YouTubeChannel<"saved"> | null>;
    findByChannelId(channelId: string, option?: YTChannelsRelationOptions): Promise<YouTubeChannel<"saved"> | null>;
    findMany(option?: YTChannelsFindManyOptions): Promise<YouTubeChannel<"saved">[]>;
    save(IYTChannel: YouTubeChannel): Promise<YouTubeChannel<"saved">>;
    delete(id: number): Promise<void>;
}
