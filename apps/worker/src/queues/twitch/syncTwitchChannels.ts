import { Queue, QueueEvents, Worker } from "bullmq";
import { connection } from "../../lib/ioredis.js";
import { prisma } from "../../lib/prisma.js";
import { CHILD_JOB_TIMEOUT_MS } from "../../services/shared.js";
import { fetchTwitchUsersQueue, fetchTwitchUsersQueueEvents } from "./fetchTwitchUsers.js";

export const syncTwitchChannelsQueue = new Queue("syncTwitchChannels", {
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

export const syncTwitchChannelsQueueEvents = new QueueEvents("syncTwitchChannels", {
    connection,
});

export const syncTwitchChannelsWorker = new Worker(
    "syncTwitchChannels",
    async (job) => {
        const channels = await prisma.youTubeChannel.findMany({
            where: {
                platform: "Twitch",
            },
        });

        job.log(`取得したTwitchチャンネル数: ${channels.length}件`);

        if (channels.length === 0) {
            job.log("同期するTwitchチャンネルが存在しないため、処理を終了します。");
            return;
        }

        const jobList = [];
        const chankSize = 50;
        while (channels.length > 0) {
            const chank = channels.splice(0, chankSize);
            const job = await fetchTwitchUsersQueue.add("fetch-Twitch-channel-info", {
                userIdList: chank.map((channel) => channel.channelId),
            });
            jobList.push(job);
        }

        job.log(`登録したジョブ数: ${jobList.length}件`);
        job.log("Twitchチャンネル情報の同期を開始します...");

        await Promise.all(
            jobList.map((job) => job.waitUntilFinished(fetchTwitchUsersQueueEvents, CHILD_JOB_TIMEOUT_MS))
        );

        job.log("Twitchチャンネル情報の同期が完了しました。");
    },
    {
        connection,
        autorun: false,
    }
);
