import { connection } from "@/infra/db/ioredis";
import { pubsubhubbub } from "@/infra/pubsubhubbub";
import { Queue, Worker } from "bullmq";

export interface subscribeYouTubeChannelFeedJobData {
    channelId: string;
}

export interface subscribeYouTubeChannelFeedJobResult {
    channelId: string;
    topic: string;
    hub: string | null;
}

export const subscribeYouTubeChannelFeedQueue = new Queue<
    subscribeYouTubeChannelFeedJobData,
    subscribeYouTubeChannelFeedJobResult
>("subscribeYouTubeChannelFeed", {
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

subscribeYouTubeChannelFeedQueue.setMaxListeners(100);

export const subscribeYouTubeChannelFeedWorker = new Worker<subscribeYouTubeChannelFeedJobData>(
    "subscribeYouTubeChannelFeed",
    (job) => {
        return new Promise<subscribeYouTubeChannelFeedJobResult>((resolve, reject) => {
            if (!pubsubhubbub) throw new Error("PubSubHubBub is not initialized");

            const topic = `https://www.youtube.com/xml/feeds/videos.xml?channel_id=${job.data.channelId}`;
            const hub = "https://pubsubhubbub.appspot.com";

            pubsubhubbub.on("subscribe", (data) => {
                if (data.topic === topic) {
                    job.log("Subscribed");
                    resolve({ channelId: job.data.channelId, topic: data.topic, hub: data.hub });
                }
            });
            pubsubhubbub.on("denied", (data) => {
                if (data.topic === topic) {
                    job.log("Denied");
                    reject(new Error("Denied"));
                }
            });

            pubsubhubbub.subscribe(topic, hub);
            job.log(`Subscribe ${topic} to ${hub}`);
            job.log("Waiting for subscribe...");

            // 5分後にタイムアウト
            setTimeout(() => {
                job.log("Timeout");
                reject(new Error("Timeout"));
            }, 5 * 60 * 1000);
        });
    },
    {
        connection,
        autorun: false,
    }
);
