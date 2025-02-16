import { Queue, QueueEvents, Worker } from "bullmq";
import { youtube } from "@googleapis/youtube";
import { AnyCreateYTChannelDTO } from "@/core/dtos/ytChannel/CreateYTChannelDTO";
import { connection } from "@/infra/db/ioredis";
import { findYTChannelService, updateYTChannelService, createYTChannelService } from "@/infra/factories/services";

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
        const channels = response.data.items;
        if (!channels) return [];

        for (let i = 0; i < channels.length; i++) {
            const item = channels[i];
            const channel = await findYTChannelService({ channelId: item.id! });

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
                await updateYTChannelService(channel.id!, createData);
            } else {
                await createYTChannelService(createData);
            }
        }
    },
    {
        connection,
        autorun: false,
    }
);
