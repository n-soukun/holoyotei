import { YouTubeChannel } from "@/core/entities/YouTubeChannel";
import { CreateYTChannelDTO } from "@/core/dtos/ytChannel/CreateYTChannelDTO";
import { createYTChannel } from "@/app/services/ytChannel/createYTChannel";
import { createPrismaClient } from "@/infra/db/prisma";
import { YTChannelsRepository } from "@/infra/db/prisma/repositories/YTChannelsRepository";

export async function createYTChannelService(data: CreateYTChannelDTO<"unsaved">): Promise<YouTubeChannel<"saved">> {
    const prisma = createPrismaClient();
    const repo = new YTChannelsRepository(prisma);
    return createYTChannel(data, repo);
}
