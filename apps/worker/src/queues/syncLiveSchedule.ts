import { Queue, QueueEvents, Worker, FlowProducer } from "bullmq";
import { connection } from "../lib/ioredis.js";
import { prisma } from "../lib/prisma.js";
import { fetchYouTubeChannelFeedJobResult } from "./fetchYouTubeChannelFeed.js";

const flowProducer = new FlowProducer();

export interface syncLiveScheduleJobData {
    maxChannels?: number;
    step?: number;
}

export const syncLiveScheduleQueue = new Queue<syncLiveScheduleJobData>("syncLiveSchedule", {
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

export const syncLiveScheduleQueueEvents = new QueueEvents("syncLiveSchedule", {
    connection,
});

export const syncLiveScheduleWorker = new Worker<syncLiveScheduleJobData>(
    "syncLiveSchedule",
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

            // YouTube Video Info を取得
            await flowProducer.add({
                name: "get-youtube-video-info",
                queueName: "syncD1Data",
                data: {
                    mode: "full",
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
                children: videoIdsChunks.map((videoIdsChunk, i) => ({
                    name: `chunk-${i}`,
                    queueName: "fetchYouTubeVideoInfo",
                    data: {
                        videoIdList: videoIdsChunk,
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
                })),
            });

            job.log("Step2 Done");
        } else {
            const channels = await prisma.youTubeChannel.findMany({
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
                queueName: "syncLiveSchedule",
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
