import { Queue, Worker } from "bullmq";
import { connection } from "../lib/ioredis.js";
import { prisma } from "../lib/prisma.js";
import { syncYouTubeChannelsQueue, syncYouTubeChannelsQueueEvents } from "./youtube/syncYouTubeChannels.js";
import { syncTwitchChannelsQueue, syncTwitchChannelsQueueEvents } from "./twitch/syncTwitchChannels.js";
import { syncTwiCasChannelsQueue, syncTwiCasChannelsQueueEvents } from "./twicas/syncTwiCasChannels.js";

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
    async (job) => {
        job.log("---- チャンネル情報の同期を開始 ----");
        job.log("YouTubeのチャンネル情報を同期します...");

        // YouTubeチャンネル情報を同期
        const syncYouTubeJob = await syncYouTubeChannelsQueue.add("sync-youtube-channels", {});
        await syncYouTubeJob.waitUntilFinished(syncYouTubeChannelsQueueEvents);

        job.log("YouTubeチャンネル情報の同期が完了しました。");
        job.log("Twitchのチャンネル情報を同期します...");

        // Twitchチャンネル情報を同期
        const syncTwitchJob = await syncTwitchChannelsQueue.add("sync-twitch-channels", {});
        await syncTwitchJob.waitUntilFinished(syncTwitchChannelsQueueEvents);

        job.log("Twitchチャンネル情報の同期が完了しました。");
        job.log("TwiCasのチャンネル情報を同期します...");

        // TwiCasチャンネル情報を同期
        const syncTwiCasJob = await syncTwiCasChannelsQueue.add("sync-twicas-channels", {});
        await syncTwiCasJob.waitUntilFinished(syncTwiCasChannelsQueueEvents);

        job.log("TwiCasチャンネル情報の同期が完了しました。");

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

        job.log(`同期するタレント数: ${talents.length}件`);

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

        job.log("タレント情報の同期が完了しました。");
    },
    {
        connection,
        autorun: false,
    }
);
