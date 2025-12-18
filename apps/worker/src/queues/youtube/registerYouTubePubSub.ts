import { Queue, QueueEvents, Worker } from "bullmq";
import { connection } from "../../lib/ioredis.js";
import { prisma } from "../../lib/prisma.js";
import { subscribeYouTubeChannelFeedQueue } from "./subscribeYouTubeChannelFeed.js";
import env from "../../env.js";

export const registerYouTubePubSubQueue = new Queue("registerYouTubePubSub", {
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

export const registerYouTubePubSubQueueEvents = new QueueEvents("registerYouTubePubSub", {
    connection,
});

export const registerYouTubePubSubWorker = new Worker(
    "registerYouTubePubSub",
    async (job) => {
        if (env.API_HOST === "localhost") {
            job.log("ローカルホスト環境のため、購読の更新をスキップします。");
            return;
        }

        job.log("YouTubeチャンネルを取得中...");
        const channels = await prisma.youTubeChannel.findMany({
            where: {
                platform: "YouTube",
            },
        });

        job.log(`${channels.length}件のチャンネルを取得しました。`);

        // PubSubHubBub に登録
        job.log("チャンネルを購読キューに追加中...");
        await Promise.all(
            channels.map((channel, i) =>
                subscribeYouTubeChannelFeedQueue.add(
                    "subscribe-" + channel.channelId,
                    {
                        channelId: channel.channelId,
                    },
                    { delay: i * 5_000 }
                )
            )
        );
        job.log("チャンネルの購読キューへの追加が完了しました。");
    },
    {
        connection,
        autorun: false,
    }
);
