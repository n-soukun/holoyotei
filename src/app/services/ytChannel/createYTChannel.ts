import type { CreateYTChannelDTO } from "@/core/dtos/ytChannel/CreateYTChannelDTO";
import { YouTubeChannel, type YouTubeChannel } from "@/core/entities/YouTubeChannel";
import type { IYTChannelsRepository } from "../../repositories/IYTChannelsRepository";

export async function createYTChannel(
    data: CreateYTChannelDTO<"unsaved">,
    repo: IYTChannelsRepository
): Promise<YouTubeChannel<"saved">> {
    const ytChannel = new YouTubeChannel(data);
    const saved = await repo.save(ytChannel);
    return saved;
}
