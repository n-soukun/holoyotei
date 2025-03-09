import { YouTubeChannel } from "@/core/entities/YouTubeChannel";
import { UpdateYTChannelDTO } from "@/core/dtos/ytChannel/UpdateYTChannelDTO";
import { updateYTChannel } from "@/app/services/ytChannel/updateYTChannel";
import { createPrismaClient } from "@/infra/db/prisma";
import { YTChannelsRepository } from "@/infra/db/prisma/repositories/YTChannelsRepository";

export async function updateYTChannelService(
    id: number,
    data: Partial<UpdateYTChannelDTO>
): Promise<YouTubeChannel<"saved">> {
    const prisma = createPrismaClient();
    const repo = new YTChannelsRepository(prisma);
    return updateYTChannel(id, data, repo);
}
