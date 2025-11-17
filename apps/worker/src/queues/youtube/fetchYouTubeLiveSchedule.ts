import { Queue, QueueEvents, Worker, FlowProducer } from "bullmq";
import { connection } from "../../lib/ioredis.js";
import { prisma } from "../../lib/prisma.js";
import { fetchYouTubeChannelFeedJobResult } from "./fetchYouTubeChannelFeed.js";
import { fetchYouTubeVideoInfoQueue } from "./fetchYouTubeVideoInfo.js";

const flowProducer = new FlowProducer();

export interface fetchYouTubeLiveScheduleJobData {
    maxChannels?: number;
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
            const childrenValues = await job.getChildrenValues<fetchYouTubeChannelFeedJobResult>();
            if (Object.keys(childrenValues).length === 0) {
                job.log("No children values");
                return;
            }

            // 配列を50件ずつに分割
            const videoIds = Object.values(childrenValues).reduce(
                (acc, cur) => acc.concat(cur.videoIds),
                [] as string[]
            );
            const videoIdsChunks = videoIds.reduce((acc, cur, i) => {
                if (i % 50 === 0) {
                    acc.push([]);
                }
                acc[acc.length - 1]?.push(cur);
                return acc;
            }, [] as string[][]);

            job.log(`Find ${videoIds.length} videos`);

            for (const videoIdsChunk of videoIdsChunks) {
                await fetchYouTubeVideoInfoQueue.add("manual-chunk", { videoIdList: videoIdsChunk });
            }

            job.log("Step2 Done");
        } else {
            const channels = await prisma.youTubeChannel.findMany({
                where: {
                    platform: "YouTube",
                },
                select: {
                    id: true,
                    channelId: true,
                },
            });

            // for debug
            if (job.data.maxChannels) {
                channels.splice(job.data.maxChannels);
            }

            job.log(`Find ${channels.length} channels`);

            // YouTube Channel XML Feed から最新の動画情報を取得
            await flowProducer.add({
                name: "get-youtube-channel-feeds",
                queueName: "fetchYouTubeLiveSchedule",
                data: {
                    step: 2,
                },
                opts: {
                    removeOnComplete: {
                        age: 60 * 60, // 1時間保持,
                        count: 100, // 最大100件保持
                    },
                    removeOnFail: {
                        age: 60 * 60 * 24, // 24時間保持
                    },
                },
                children: channels.map((channel, i) => ({
                    name: `channel-${channel.id}`,
                    queueName: "fetchYouTubeChannelFeed",
                    data: {
                        channelId: channel.channelId,
                    },
                    opts: {
                        delay: i * 1000,
                        removeOnComplete: {
                            age: 60 * 60, // 1時間保持,
                            count: 100, // 最大100件保持
                        },
                        removeOnFail: {
                            age: 60 * 60 * 24, // 24時間保持
                        },
                    },
                })),
            });

            job.log("Step1 Done");
        }
    },
    {
        connection,
        autorun: false,
    }
);
