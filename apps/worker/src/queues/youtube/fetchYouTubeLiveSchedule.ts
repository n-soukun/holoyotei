import { Queue, QueueEvents, Worker, FlowProducer } from "bullmq";
import { connection } from "../../lib/ioredis.js";
import { prisma } from "../../lib/prisma.js";
import { fetchYouTubeChannelFeedJobResult } from "./fetchYouTubeChannelFeed.js";
import { fetchYouTubeVideoInfoQueue } from "./fetchYouTubeVideoInfo.js";

const flowProducer = new FlowProducer();

export interface fetchYouTubeLiveScheduleJobData {
    step?: number;
}

export const fetchYouTubeLiveScheduleQueue = new Queue<fetchYouTubeLiveScheduleJobData>("fetchYouTubeLiveSchedule", {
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

export const fetchYouTubeLiveScheduleQueueEvents = new QueueEvents("fetchYouTubeLiveSchedule", {
    connection,
});

export const fetchYouTubeLiveScheduleWorker = new Worker<fetchYouTubeLiveScheduleJobData>(
    "fetchYouTubeLiveSchedule",
    async (job) => {
        if (job.data.step === 2) {
            // STEP2: 子ジョブの結果を集約して動画情報取得ジョブを追加する

            // 子ジョブの結果を取得
            const childrenValues = await job.getChildrenValues<fetchYouTubeChannelFeedJobResult>();
            if (Object.keys(childrenValues).length === 0) {
                job.log("[ERROR] 子ジョブの結果が取得できませんでした");
                return;
            }

            // 全ての動画IDを一つの配列にまとめる
            const videoIds = Object.values(childrenValues).reduce(
                (acc, cur) => acc.concat(cur.videoIds),
                [] as string[]
            );

            // 動画IDを50件ずつに分割
            const videoIdsChunks = videoIds.reduce((acc, cur, i) => {
                if (i % 50 === 0) {
                    acc.push([]);
                }
                acc[acc.length - 1]?.push(cur);
                return acc;
            }, [] as string[][]);

            job.log(
                `[INFO] ${videoIds.length}件の動画IDが見つかりました。${videoIdsChunks.length}件のチャンクに分割します。`
            );

            for (const videoIdsChunk of videoIdsChunks) {
                await fetchYouTubeVideoInfoQueue.add("fetchYouTubeVideoInfo", { videoIdList: videoIdsChunk });
            }

            job.log("[INFO] Step2 完了");
        } else {
            // STEP1: データベースからYouTubeチャンネルを取得し、子ジョブを追加する

            const channels = await prisma.youTubeChannel.findMany({
                where: {
                    platform: "YouTube",
                },
                select: {
                    id: true,
                    channelId: true,
                },
            });

            job.log(`[INFO] ${channels.length}件のYouTubeチャンネルが見つかりました。`);

            // XMLフィードを取得後、ステップ2が実行されるようにフロージョブを作成
            await flowProducer.add({
                name: "get-youtube-channel-feeds",
                queueName: "fetchYouTubeLiveSchedule",
                data: {
                    step: 2,
                },
                opts: {
                    // ログを一定期間保存
                    removeOnComplete: {
                        age: 60 * 60,
                        count: 100,
                    },
                    removeOnFail: {
                        age: 60 * 60 * 24,
                    },
                },
                children: channels.map((channel, i) => ({
                    name: `channel-${channel.id}`,
                    queueName: "fetchYouTubeChannelFeed",
                    data: {
                        channelId: channel.channelId,
                    },
                    opts: {
                        // チャンネルごとに1秒ずつ遅延を追加してAPI制限を回避
                        delay: i * 1000,
                        // ログを一定期間保存
                        removeOnComplete: {
                            age: 60 * 60,
                            count: 100,
                        },
                        removeOnFail: {
                            age: 60 * 60 * 24,
                        },
                    },
                })),
            });

            job.log("[INFO] Step1 完了");
        }
    },
    {
        connection,
        autorun: false,
    }
);
