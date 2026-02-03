import { Queue, Worker } from "bullmq";
import { pubsubhubbub } from "../../lib/pubsubhubbub.js";
import { connection } from "../../lib/ioredis.js";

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

            const subscribeHandler = (data: { topic: string; hub: string | null }) => {
                // 登録に成功した場合
                if (data.topic === topic) {
                    job.log("[INFO] 正常に登録されました");
                    resolve({ channelId: job.data.channelId, topic: data.topic, hub: data.hub });
                    pubsubhubbub?.removeListener("subscribe", subscribeHandler);
                }
            };

            const deniedHandler = (data: { topic: string; hub: string | null }) => {
                // 登録が拒否された場合
                if (data.topic === topic) {
                    job.log("[ERROR] 登録が拒否されました");
                    reject(new Error("Denied"));
                    pubsubhubbub?.removeListener("denied", deniedHandler);
                }
            };

            // イベントリスナーを登録
            pubsubhubbub.on("subscribe", subscribeHandler);
            pubsubhubbub.on("denied", deniedHandler);

            pubsubhubbub.subscribe(topic, hub);
            job.log(`[INFO] ${topic}を${hub}へ登録します`);
            job.log("[INFO] 登録完了を待機しています...");

            // 1分後にタイムアウト
            setTimeout(() => {
                job.log("[ERROR] 登録がタイムアウトしました");
                reject(new Error("Timeout"));
            }, 60 * 1000);
        });
    },
    {
        connection,
        autorun: false,
    }
);
