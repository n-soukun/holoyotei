import { Queue, QueueEvents, Worker } from "bullmq";
import { Prisma } from "@holoyotei/db";
import { youtubeClient } from "../lib/youtube.js";
import { connection } from "../lib/ioredis.js";
import { prisma } from "../lib/prisma.js";

export interface fetchYouTubeChannelInfoJobData {
    channelIdList?: string[];
    customUrl?: string;
}

export const fetchYouTubeChannelInfoQueue = new Queue<fetchYouTubeChannelInfoJobData>("fetchYouTubeChannelInfo", {
    connection,
    defaultJobOptions: {
        removeOnComplete: {
            age: 60 * 60, // 1時間保持,
            count: 100, // 最大100件保持
        },
        removeOnFail: {
            age: 60 * 60 * 24, // 24時間保持
        },
    },
});

fetchYouTubeChannelInfoQueue.setMaxListeners(100);

export const fetchYouTubeChannelInfoQueueEvents = new QueueEvents("fetchYouTubeChannelInfo", {
    connection,
});

export const fetchYouTubeChannelInfoWorker = new Worker<fetchYouTubeChannelInfoJobData>(
    "fetchYouTubeChannelInfo",
    async (job) => {
        let response;
        if (job.data.channelIdList) {
            response = await youtubeClient.channels.list({
                part: ["snippet", "brandingSettings", "statistics", "id"],
                id: job.data.channelIdList,
            });
        } else if (job.data.customUrl) {
            response = await youtubeClient.channels.list({
                part: ["snippet", "brandingSettings", "statistics", "id"],
                forHandle: job.data.customUrl,
            });
        } else {
            throw new Error("channelIdList or customUrl is required");
        }
        const channels = response.data.items;
        if (!channels) return [];

        for (let i = 0; i < channels.length; i++) {
            const item = channels[i];
            if (!item || !item.id) continue;
            const channel = await prisma.youTubeChannel.findFirst({
                where: { channelId: item.id },
            });

            const createData: Prisma.YouTubeChannelCreateInput = {
                customUrl: item.snippet?.customUrl ?? "",
                channelId: item.id!,
                title: item.snippet?.title ?? "",
                icon: item.snippet?.thumbnails?.default?.url ?? "",
                bannerExternalUrl: item.brandingSettings?.image?.bannerExternalUrl ?? "",
                url: `https://www.youtube.com/channel/${item.id}`,
                subscriberCount: parseInt(item.statistics?.subscriberCount ?? "0"),
                callbackUrl: "",
                talent: {
                    connect: (channel ? { id: channel.talentId } : undefined) as Prisma.TalentWhereUniqueInput,
                },
            };

            if (channel) {
                await prisma.youTubeChannel.update({
                    where: { id: channel.id },
                    data: createData,
                });
            } else {
                await prisma.youTubeChannel.create({
                    data: createData,
                });
            }
        }
    },
    {
        connection,
        autorun: false,
    }
);
