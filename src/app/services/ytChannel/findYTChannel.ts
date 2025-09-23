import type { YouTubeChannel } from "@/core/entities/YouTubeChannel";
import type { IYTChannelsRepository, YTChannelsFindByIdOptions } from "../../repositories/IYTChannelsRepository";

export type findYTChannelUniqueOption = { id: number } | { channelId: string };

export interface findYTChannelOption extends YTChannelsFindByIdOptions {}

const defaultOption: findYTChannelOption = {};

export async function findYTChannel(
    uniqueKey: findYTChannelUniqueOption,
    option: findYTChannelOption = defaultOption,
    repo: IYTChannelsRepository
): Promise<YouTubeChannel<"saved"> | null> {
    if ("id" in uniqueKey) {
        return await repo.findById(uniqueKey.id, option);
    } else if ("channelId" in uniqueKey) {
        return await repo.findByChannelId(uniqueKey.channelId, option);
    } else {
        throw new Error("Invalid unique key");
    }
}
