import { Queue, type QueueEvents, Worker } from "bullmq";
import { connection } from "../lib/ioredis.js";
import { prisma } from "../lib/prisma.js";
import { syncYouTubeChannelsQueue, syncYouTubeChannelsQueueEvents } from "./youtube/syncYouTubeChannels.js";
import { syncTwitchChannelsQueue, syncTwitchChannelsQueueEvents } from "./twitch/syncTwitchChannels.js";
import { syncTwiCasChannelsQueue, syncTwiCasChannelsQueueEvents } from "./twicas/syncTwiCasChannels.js";
import { CHILD_JOB_TIMEOUT_MS } from "../services/shared.js";

/** 各プラットフォームのチャンネル情報の同期 */
const channelSyncs: { name: string; jobName: string; queue: Queue; queueEvents: QueueEvents }[] = [
    {
        name: "YouTube",
        jobName: "sync-youtube-channels",
        queue: syncYouTubeChannelsQueue,
        queueEvents: syncYouTubeChannelsQueueEvents,
    },
    {
        name: "Twitch",
        jobName: "sync-twitch-channels",
        queue: syncTwitchChannelsQueue,
        queueEvents: syncTwitchChannelsQueueEvents,
    },
    {
        name: "TwiCas",
        jobName: "sync-twicas-channels",
        queue: syncTwiCasChannelsQueue,
        queueEvents: syncTwiCasChannelsQueueEvents,
    },
];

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

        // 1つのプラットフォームが失敗しても、残りの同期とタレント情報の更新は続ける
        const failed: string[] = [];
        for (const sync of channelSyncs) {
            job.log(`${sync.name}のチャンネル情報を同期します...`);
            try {
                const syncJob = await sync.queue.add(sync.jobName, {});
                await syncJob.waitUntilFinished(sync.queueEvents, CHILD_JOB_TIMEOUT_MS);
                job.log(`${sync.name}のチャンネル情報の同期が完了しました。`);
            } catch (error) {
                job.log(`[ERROR] ${sync.name}のチャンネル情報を同期できませんでした: ${error}`);
                failed.push(sync.name);
            }
        }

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

        // 失敗があればジョブを失敗にして、管理画面で気付けるようにする
        if (failed.length > 0) {
            throw new Error(`チャンネル情報を同期できませんでした: ${failed.join(", ")}`);
        }
    },
    {
        connection,
        autorun: false,
    }
);
