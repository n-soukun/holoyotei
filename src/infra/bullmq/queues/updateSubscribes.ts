import { Queue, QueueEvents, Worker } from "bullmq";
import { connection } from "../../db/ioredis";
import { findManyYTChannelsService } from "@/infra/factories/services";
import { subscribeYouTubeChannelFeedQueue } from "./subscribeYouTubeChannelFeed";

export interface updateSubscribesJobData {
    maxChannels?: number;
}

export const updateSubscribesQueue = new Queue<updateSubscribesJobData>("updateSubscribes", {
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

export const updateSubscribesQueueEvents = new QueueEvents("updateSubscribes", {
    connection,
});

export const updateSubscribesWorker = new Worker<updateSubscribesJobData>(
    "updateSubscribes",
    async (job) => {
        const channels = await findManyYTChannelsService();

        // for debug
        if (job.data.maxChannels) {
            channels.splice(job.data.maxChannels);
        }

        job.log(`Find ${channels.length} channels`);

        // PubSubHubBub に登録
        job.log("Subscribe channels...");
        const childJobs = await Promise.all(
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

        job.log("Finish");
    },
    {
        connection,
        autorun: false,
    }
);
