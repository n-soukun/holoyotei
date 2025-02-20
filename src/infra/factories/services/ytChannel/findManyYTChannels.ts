import { YouTubeChannel } from "@/core/entities/YouTubeChannel";
import { createPrismaClient } from "@/infra/db/prisma";
import { YTChannelsRepository } from "@/infra/db/prisma/repositories/YTChannelsRepository";
import {
    findManyYTChannels,
    findManyYTChannelsFilterOption,
    findManyYTChannelsOption,
} from "@/app/services/ytChannel/findManyYTchannels";

export async function findManyYTChannelsService(
    filter?: findManyYTChannelsFilterOption,
    option?: findManyYTChannelsOption
): Promise<YouTubeChannel<"saved">[]> {
    const prisma = createPrismaClient();
    const repo = new YTChannelsRepository(prisma);
    return findManyYTChannels(filter, option, repo);
}
