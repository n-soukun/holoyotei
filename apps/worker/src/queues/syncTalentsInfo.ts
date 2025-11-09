import { Queue, Worker } from "bullmq";
import { connection } from "../lib/ioredis.js";
import { prisma } from "../lib/prisma.js";
import { fetchYouTubeChannelInfoQueue, fetchYouTubeChannelInfoQueueEvents } from "./fetchYouTubeChannelInfo.js";

export const syncTalentsInfoQueue = new Queue("syncTalentsInfo", {
    connection,
    defaultJobOptions: {
        removeOnComplete: {
            age: 60 * 60 * 24, // 24時間保持,
            count: 100, // 最大100件保持
        },
        removeOnFail: {
            age: 60 * 60 * 24 * 7, // 1週間保持
        },
    },
});

export const syncTalentsInfoWorker = new Worker(
    "syncTalentsInfo",
    async (_) => {
        const channels = await prisma.youTubeChannel.findMany({
            where: {
                platform: "YouTube",
            },
        });

        const jobList = [];
        const chankSize = 50;
        while (channels.length > 0) {
            const chank = channels.splice(0, chankSize);
            const job = await fetchYouTubeChannelInfoQueue.add("fetch-youtube-channel-info", {
                channelIdList: chank.map((channel) => channel.channelId),
            });
            jobList.push(job);
        }
        await Promise.all(jobList.map((job) => job.waitUntilFinished(fetchYouTubeChannelInfoQueueEvents)));

        //---- タレントの情報を同期 ----//
        const talents = await prisma.talent.findMany({
            select: {
                id: true,
                ytChannels: {
                    select: {
                        url: true,
                        icon: true,
                        bannerExternalUrl: true,
                        subscriberCount: true,
                    },
                },
            },
        });
        for (const talent of talents) {
            // 一番登録者が多いチャンネルを代表にする
            const mainChannel = talent.ytChannels.reduce((prev, current) => {
                return (prev?.subscriberCount ?? 0) > (current.subscriberCount ?? 0) ? prev : current;
            }, talent.ytChannels[0]);
            if (!mainChannel) {
                continue;
            }
            await prisma.talent.update({
                where: { id: talent.id },
                data: {
                    icon: mainChannel.icon,
                    banner: mainChannel.bannerExternalUrl,
                    youtubeChannelUrl: mainChannel.url,
                    youtubeSubscribers: mainChannel.subscriberCount,
                },
            });
        }
    },
    {
        connection,
        autorun: false,
    }
);
