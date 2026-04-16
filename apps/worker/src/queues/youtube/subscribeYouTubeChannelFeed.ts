import { Queue, UnrecoverableError, Worker } from "bullmq";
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
        attempts: 5, // 最大5回リトライ
        backoff: {
            type: "exponential", // リトライごとに待機時間が指数関数的に増加
            delay: 30 * 1000, // 初回リトライは30秒後
        },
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
            const subscriber = pubsubhubbub;

            const topic = `https://www.youtube.com/xml/feeds/videos.xml?channel_id=${job.data.channelId}`;
            const hub = "https://pubsubhubbub.appspot.com";
            let isSettled = false;

            const cleanup = () => {
                subscriber.removeListener("subscribe", subscribeHandler);
                subscriber.removeListener("denied", deniedHandler);
                clearTimeout(timeoutId);
            };

            const resolveOnce = (value: subscribeYouTubeChannelFeedJobResult) => {
                if (isSettled) return;
                isSettled = true;
                cleanup();
                resolve(value);
            };

            const rejectOnce = (error: Error) => {
                if (isSettled) return;
                isSettled = true;
                cleanup();
                reject(error);
            };

            const subscribeHandler = (data: { topic: string; hub: string | null }) => {
                // 登録に成功した場合
                if (data.topic === topic) {
                    job.log("[INFO] 正常に登録されました");
                    resolveOnce({ channelId: job.data.channelId, topic: data.topic, hub: data.hub });
                }
            };

            const deniedHandler = (data: { topic: string; hub: string | null }) => {
                // 登録が拒否された場合
                if (data.topic === topic) {
                    job.log("[ERROR] 登録が拒否されました");
                    rejectOnce(new UnrecoverableError("Denied"));
                }
            };

            const timeoutId = setTimeout(() => {
                job.log("[ERROR] 登録がタイムアウトしました");
                rejectOnce(new Error("Timeout"));
            }, 60 * 1000);

            // イベントリスナーを登録
            subscriber.on("subscribe", subscribeHandler);
            subscriber.on("denied", deniedHandler);

            void subscriber.subscribe(topic, hub).catch((error) => {
                job.log(`[ERROR] 購読リクエスト送信失敗: ${error instanceof Error ? error.message : String(error)}`);
                rejectOnce(error instanceof Error ? error : new Error(String(error)));
            });
            job.log(`[INFO] ${topic}を${hub}へ登録します`);
            job.log("[INFO] 登録完了を待機しています...");
        });
    },
    {
        connection,
        autorun: false,
    }
);
