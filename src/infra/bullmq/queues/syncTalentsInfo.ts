import { Queue, Worker } from "bullmq";
import { connection } from "@/infra/db/ioredis";
import { findManyYTChannelsService } from "@/infra/factories/services";
import { syncTalentsInfoService } from "@/infra/factories/services/talent/syncTalentsInfoService";
import { fetchYouTubeChannelInfoQueue, fetchYouTubeChannelInfoQueueEvents } from "./fetchYouTubeChannelInfo";

export const syncTalentsInfoQueue = new Queue("syncTalentsInfo", {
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

export const syncTalentsInfoWorker = new Worker(
    "syncTalentsInfo",
    async (_) => {
        const channels = await findManyYTChannelsService();

        const jobList = [];
        const chankSize = 50;
        while (channels.length > 0) {
            const chank = channels.splice(0, chankSize);
            const job = await fetchYouTubeChannelInfoQueue.add("fetch-youtube-channel-info", {
                channelIdList: chank.map((channel) => channel.channelId),
            });
            jobList.push(job);
        }
        await Promise.all(jobList.map((job) => job.waitUntilFinished(fetchYouTubeChannelInfoQueueEvents)));

        await syncTalentsInfoService();
    },
    {
        connection,
        autorun: false,
    }
);
