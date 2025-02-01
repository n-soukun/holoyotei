import type { UpdateYTChannelDTO } from "@/core/dtos/ytChannel/UpdateYTChannelDTO";
import { type YouTubeChannel } from "@/core/entities/YouTubeChannel";
import type { IYTChannelsRepository } from "../../repositories/IYTChannelsRepository";

export async function updateYTChannel(
    id: number,
    data: Partial<UpdateYTChannelDTO>,
    repo: IYTChannelsRepository
): Promise<YouTubeChannel<"saved">> {
    const ytChannel = await repo.findById(id);
    if (!ytChannel) {
        throw new Error("YTChannel not found");
    }

    const updated = ytChannel.update(data);
    const saved = await repo.save(updated);
    return saved;
}
