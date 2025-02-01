import type { IYTChannelsRepository } from "@/app/repositories/IYTChannelsRepository";
import type { YouTubeChannel } from "@/core/entities/YouTubeChannel";

export class YTChannelsRepository implements IYTChannelsRepository {
    private id = 0;
    private ytChannels: YouTubeChannel<"saved">[] = [];

    async findById(id: number): Promise<YouTubeChannel<"saved"> | null> {
        const ytChannel = this.ytChannels.find((t) => t.id === id);
        return ytChannel ?? null;
    }

    async findMany(): Promise<YouTubeChannel<"saved">[]> {
        return this.ytChannels;
    }

    async save(ytChannel: YouTubeChannel<"saved"> | YouTubeChannel<"unsaved">): Promise<YouTubeChannel<"saved">> {
        const date = new Date();

        let saved;
        if (ytChannel.isSaved()) {
            saved = ytChannel.save({
                updatedAt: date,
            });
            this.ytChannels[ytChannel.id] = saved;
        } else {
            this.id++;
            saved = ytChannel.save({
                id: this.id,
                createdAt: date,
                updatedAt: date,
            });
            this.ytChannels.push(saved);
        }
        return saved;
    }

    async delete(id: number): Promise<void> {
        this.ytChannels = this.ytChannels.filter((t) => t.id !== id);
    }
}
