import { Queue, QueueEvents, Worker } from "bullmq";
import { connection } from "../../lib/ioredis.js";
import { prisma } from "../../lib/prisma.js";
import { CHILD_JOB_TIMEOUT_MS } from "../../services/shared.js";
import { fetchTwiCasUserInfoQueue, fetchTwiCasUserInfoQueueEvents } from "./fetchTwiCasUserInfo.js";

export const syncTwiCasChannelsQueue = new Queue("syncTwiCasChannels", {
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

export const syncTwiCasChannelsQueueEvents = new QueueEvents("syncTwiCasChannels", {
    connection,
});

export const syncTwiCasChannelsWorker = new Worker(
    "syncTwiCasChannels",
    async (job) => {
        const channels = await prisma.youTubeChannel.findMany({
            where: {
                platform: "TwitCasting",
            },
        });

        job.log(`${channels.length}件のTwiCasチャンネルを取得しました。`);

        if (channels.length === 0) {
            job.log("TwiCasチャンネルが存在しないため、同期を終了します。");
            return;
        }

        const jobList = await Promise.all(
            channels.map((channel, i) =>
                fetchTwiCasUserInfoQueue.add(
                    "fetch-twicas-user-info",
                    {
                        userId: channel.channelId,
                    },
                    {
                        delay: i * 2_000,
                    }
                )
            )
        );

        job.log("TwiCasチャンネルの同期ジョブをキューに追加しました。");
        job.log("ジョブの完了を待機しています...");

        await Promise.all(
            jobList.map((job) => job.waitUntilFinished(fetchTwiCasUserInfoQueueEvents, CHILD_JOB_TIMEOUT_MS))
        );

        job.log("すべてのTwiCasチャンネルの同期が完了しました。");
    },
    {
        connection,
        autorun: false,
    }
);
