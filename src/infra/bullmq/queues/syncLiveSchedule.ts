import { Queue, QueueEvents, Worker } from "bullmq";
import { connection } from "../../db/ioredis";
import { fetchYouTubeChannelFeedQueue, fetchYouTubeChannelFeedQueueEvents } from "./fetchYouTubeChannelFeed";
import { fetchYouTubeVideoInfoQueue } from "./fetchYouTubeVideoInfo";
import { findManyYTChannelsService } from "@/infra/factories/services";

export interface syncLiveScheduleJobData {
    maxChannels?: number;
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
        const channels = await findManyYTChannelsService();

        // for debug
        if (job.data.maxChannels) {
            channels.splice(job.data.maxChannels);
        }

        job.log(`Find ${channels.length} channels`);

        let videoIds: string[] = [];

        // YouTube Channel XML Feed から最新の動画情報を取得
        job.log("Create child jobs...");
        const childJobs = await Promise.all(
            channels.map((channel, i) =>
                fetchYouTubeChannelFeedQueue.add(
                    "fetch-" + channel.customUrl,
                    {
                        channelId: channel.channelId,
                    },
                    { delay: i * 5_000 }
                )
            )
        );

        job.log("Wait for child jobs...");
        const timer = setInterval(async () => {
            if (videoIds.length >= 50) {
                const chank = videoIds.splice(0, 50);
                await fetchYouTubeVideoInfoQueue.add("fetch-youtube-video-info", {
                    videoIdList: chank,
                });
            }
        }, 1_000);

        await Promise.all(
            childJobs.map(async (job) => {
                const result = await job.waitUntilFinished(fetchYouTubeChannelFeedQueueEvents);
                videoIds.push(...result.videoIds);
            })
        );

        clearInterval(timer);

        if (videoIds.length) {
            const chankSize = 50;
            for (let i = 0; i < videoIds.length; i += chankSize) {
                const chank = videoIds.slice(i, i + chankSize);
                await fetchYouTubeVideoInfoQueue.add("fetch-youtube-video-info", {
                    videoIdList: chank,
                });
            }
        }

        job.log("Finish");
    },
    {
        connection,
        autorun: false,
    }
);
