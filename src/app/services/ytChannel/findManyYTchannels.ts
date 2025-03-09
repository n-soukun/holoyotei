import { YTChannelsFindManyOptions } from "@/app/repositories/IYTChannelsRepository";
import { YouTubeChannel } from "@/core/entities/YouTubeChannel";
import { YTChannelsRepository } from "@/infra/db/prisma/repositories/YTChannelsRepository";

export interface findManyYTChannelsFilterOption extends YTChannelsFindManyOptions {}

export interface findManyYTChannelsOption {
    includeRelations?: boolean;
}

const defaultFilter: findManyYTChannelsFilterOption = {};
const defaultOption: findManyYTChannelsOption = {};

export function findManyYTChannels(
    filter: findManyYTChannelsFilterOption = defaultFilter,
    option: findManyYTChannelsOption = defaultOption,
    repo: YTChannelsRepository
): Promise<YouTubeChannel<"saved">[]> {
    return repo.findMany(filter, option.includeRelations ? "relation" : "normal");
}
