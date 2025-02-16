import type { YouTubeChannel } from "@/core/entities/YouTubeChannel";
import type { IYTChannelsRepository } from "../../repositories/IYTChannelsRepository";

export type findYTChannelUniqueOption = { id: number } | { channelId: string };

export interface findYTChannelOption {
    includeRelations?: boolean;
}

const defaultOption: findYTChannelOption = {
    includeRelations: false,
};

export async function findYTChannel(
    uniqueKey: findYTChannelUniqueOption,
    option: findYTChannelOption = defaultOption,
    repo: IYTChannelsRepository
): Promise<YouTubeChannel<"saved"> | null> {
    if ("id" in uniqueKey) {
        return await repo.findById(uniqueKey.id, option.includeRelations ? "relation" : "normal");
    } else if ("channelId" in uniqueKey) {
        return await repo.findByChannelId(uniqueKey.channelId, option.includeRelations ? "relation" : "normal");
    } else {
        throw new Error("Invalid unique key");
    }
}
