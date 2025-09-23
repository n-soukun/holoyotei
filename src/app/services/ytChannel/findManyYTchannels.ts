import { YTChannelsFindManyOptions } from "@/app/repositories/IYTChannelsRepository";
import { YouTubeChannel } from "@/core/entities/YouTubeChannel";
import { IYTChannelsRepository } from "@/app/repositories/IYTChannelsRepository";

export interface findManyYTChannelsFilterOption extends YTChannelsFindManyOptions {}

export interface findManyYTChannelsOption {}

const defaultFilter: findManyYTChannelsFilterOption = {};
const defaultOption: findManyYTChannelsOption = {};

export function findManyYTChannels(
    filter: findManyYTChannelsFilterOption = defaultFilter,
    option: findManyYTChannelsOption = defaultOption,
    repo: IYTChannelsRepository
): Promise<YouTubeChannel<"saved">[]> {
    return repo.findMany(filter);
}
