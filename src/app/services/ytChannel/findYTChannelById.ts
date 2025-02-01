import type { YouTubeChannel } from "@/core/entities/YouTubeChannel";
import type { IYTChannelsRepository } from "../../repositories/IYTChannelsRepository";

export async function findYTChannelById(
    id: number,
    repo: IYTChannelsRepository
): Promise<YouTubeChannel<"saved"> | null> {
    const ytChannel = await repo.findById(id);
    return ytChannel;
}
