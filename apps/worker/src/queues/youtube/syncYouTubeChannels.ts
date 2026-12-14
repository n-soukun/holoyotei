import { Queue, QueueEvents, Worker } from "bullmq";
import { connection } from "../../lib/ioredis.js";
import { prisma } from "../../lib/prisma.js";
import { CHILD_JOB_TIMEOUT_MS } from "../../services/shared.js";
import { fetchYouTubeChannelInfoQueue, fetchYouTubeChannelInfoQueueEvents } from "./fetchYouTubeChannelInfo.js";

export const syncYouTubeChannelsQueue = new Queue("syncYouTubeChannels", {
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

export const syncYouTubeChannelsQueueEvents = new QueueEvents("syncYouTubeChannels", {
    connection,
});

export const syncYouTubeChannelsWorker = new Worker(
    "syncYouTubeChannels",
    async (job) => {
        const channels = await prisma.youTubeChannel.findMany({
            where: {
                platform: "YouTube",
            },
        });

        job.log(`[INFO] 取得したYouTubeチャンネル数: ${channels.length}件`);

        if (channels.length === 0) {
            job.log("[INFO] 同期するYouTubeチャンネルが存在しないため、処理を終了します。");
            return;
        }

        // チャンネル情報取得ジョブをチャンクに分けて登録
        const jobList = [];
        const chankSize = 50;
        while (channels.length > 0) {
            const chank = channels.splice(0, chankSize);
            const job = await fetchYouTubeChannelInfoQueue.add("fetch-youtube-channel-info", {
                channelIdList: chank.map((channel) => channel.channelId),
            });
            jobList.push(job);
        }

        job.log(`[INFO] 登録したジョブ数: ${jobList.length}件`);
        job.log("[INFO] YouTubeチャンネル情報の同期を開始します...");

        // 全てのジョブの完了を待機
        await Promise.all(
            jobList.map((job) => job.waitUntilFinished(fetchYouTubeChannelInfoQueueEvents, CHILD_JOB_TIMEOUT_MS))
        );

        job.log("[INFO] YouTubeチャンネル情報の同期が完了しました。");
    },
    {
        connection,
        autorun: false,
    }
);
