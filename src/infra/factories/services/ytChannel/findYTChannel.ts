import { YouTubeChannel } from "@/core/entities/YouTubeChannel";
import { findYTChannel, findYTChannelOption, findYTChannelUniqueOption } from "@/app/services/ytChannel/findYTChannel";
import { createPrismaClient } from "@/infra/db/prisma";
import { YTChannelsRepository } from "@/infra/db/prisma/repositories/YTChannelsRepository";

export async function findYTChannelService(
    uniqueKey: findYTChannelUniqueOption,
    option?: findYTChannelOption
): Promise<YouTubeChannel<"saved"> | null> {
    const prisma = createPrismaClient();
    const repo = new YTChannelsRepository(prisma);
    return findYTChannel(uniqueKey, option, repo);
}
