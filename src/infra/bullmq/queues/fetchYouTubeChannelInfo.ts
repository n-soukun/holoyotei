import { Queue, QueueEvents, Worker } from "bullmq";
import { connection } from "@/infra/db/ioredis";
import { youtube } from "@googleapis/youtube";
import { createPrismaClient } from "@/infra/db/prisma";
import { YTChannelsRepository } from "@/infra/db/prisma/repositories/YTChannelsRepository";
import { AnyCreateYTChannelDTO } from "@/core/dtos/ytChannel/CreateYTChannelDTO";
import { YouTubeChannel } from "@/core/entities/YouTubeChannel";

export interface fetchYouTubeChannelInfoJobData {
    channelIdList?: string[];
    customUrl?: string;
}

export const fetchYouTubeChannelInfoQueue = new Queue<fetchYouTubeChannelInfoJobData>("fetchYouTubeChannelInfo", {
    connection,
});

export const fetchYouTubeChannelInfoQueueEvents = new QueueEvents("fetchYouTubeChannelInfo", {
    connection,
});

export const fetchYouTubeChannelInfoWorker = new Worker<fetchYouTubeChannelInfoJobData>(
    "fetchYouTubeChannelInfo",
    async (job) => {
        const youtubeClient = youtube({
            version: "v3",
            auth: process.env.YOUTUBE_API_KEY,
        });

        const response = await youtubeClient.channels.list({
            part: ["snippet", "statistics", "id"],
            id: job.data.channelIdList,
            forHandle: job.data.customUrl,
        });

        const items = response.data.items;
        if (!items) return [];

        const prisma = createPrismaClient();
        const ytChannelsRepo = new YTChannelsRepository(prisma);

        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            const channel = await ytChannelsRepo.findByChannelId(item.id!);

            const createData: AnyCreateYTChannelDTO = {
                talentId: channel?.talentId ?? null,
                customUrl: item.snippet?.customUrl ?? "",
                channelId: item.id!,
                title: item.snippet?.title ?? "",
                icon: item.snippet?.thumbnails?.default?.url ?? "",
                url: `https://www.youtube.com/channel/${item.id}`,
                subscriberCount: parseInt(item.statistics?.subscriberCount ?? "0"),
                callbackUrl: "",
            };

            if (channel) {
                const updated = channel.update(createData);
                await ytChannelsRepo.save(updated);
            } else {
                const newProgram = new YouTubeChannel(createData);
                await ytChannelsRepo.save(newProgram);
            }
        }
    },
    {
        connection,
        autorun: false,
    }
);
