import { YTChannelsFindManyOptions } from "@/app/repositories/IYTChannelsRepository";
import { YouTubeChannel } from "@/core/entities/YouTubeChannel";
import { YTChannelsRepository } from "@/infra/db/prisma/repositories/YTChannelsRepository";

export interface findManyYTChannelsOption extends YTChannelsFindManyOptions {}

const defaultOption: findManyYTChannelsOption = {};

export function findManyYTChannels(
    option: findManyYTChannelsOption = defaultOption,
    repo: YTChannelsRepository
): Promise<YouTubeChannel<"saved">[]> {
    return repo.findMany(option);
}
