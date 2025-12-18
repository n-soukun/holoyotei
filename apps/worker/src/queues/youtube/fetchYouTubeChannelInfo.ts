import { Queue, QueueEvents, Worker } from "bullmq";
import { Prisma } from "@holoyotei/db";
import { youtubeClient } from "../../lib/youtube.js";
import { connection } from "../../lib/ioredis.js";
import { prisma } from "../../lib/prisma.js";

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
        // YouTube Data APIを使用してチャンネル情報を取得
        const part = ["snippet", "brandingSettings", "statistics", "id"];
        let response;
        if (job.data.channelIdList) {
            response = await youtubeClient.channels.list({
                part,
                id: job.data.channelIdList,
            });
        } else if (job.data.customUrl) {
            response = await youtubeClient.channels.list({
                part,
                forHandle: job.data.customUrl,
            });
        } else {
            throw new Error("channelIdList or customUrl is required");
        }
        const channels = response.data.items;
        if (!channels) return [];

        // 取得したチャンネル情報をデータベースに保存または更新
        for (const channel of channels) {
            if (!channel.id) {
                job.log("[ERROR] チャンネルIDが存在しません");
                continue;
            }
            const createData: Prisma.YouTubeChannelCreateInput = {
                customUrl: channel.snippet?.customUrl ?? "",
                channelId: channel.id,
                title: channel.snippet?.title ?? "",
                icon: channel.snippet?.thumbnails?.default?.url ?? "",
                bannerExternalUrl: channel.brandingSettings?.image?.bannerExternalUrl ?? "",
                url: `https://www.youtube.com/channel/${channel.id}`,
                subscriberCount: parseInt(channel.statistics?.subscriberCount ?? "0"),
                callbackUrl: "",
            };

            await prisma.youTubeChannel.upsert({
                where: {
                    platform_channelId: {
                        platform: "YouTube",
                        channelId: channel.id,
                    },
                },
                create: createData,
                update: createData,
            });
        }
    },
    {
        connection,
        autorun: false,
    }
);
