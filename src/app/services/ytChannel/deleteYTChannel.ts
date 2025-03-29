import type { IYTChannelsRepository } from "../../repositories/IYTChannelsRepository";

export async function deleteYTChannel(id: number, repo: IYTChannelsRepository): Promise<void> {
    const ytChannel = await repo.findById(id);
    if (!ytChannel) {
        throw new Error("YTChannel not found");
    }

    return repo.delete(id);
}
