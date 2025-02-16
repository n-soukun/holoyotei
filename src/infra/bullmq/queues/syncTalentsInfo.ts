import { Queue, Worker } from "bullmq";
import { connection } from "@/infra/db/ioredis";
import { findManyYTChannelsService } from "@/infra/factories/services";
import { syncTalentsInfoService } from "@/infra/factories/services/talent/syncTalentsInfoService";
import { fetchYouTubeChannelInfoQueue, fetchYouTubeChannelInfoQueueEvents } from "./fetchYouTubeChannelInfo";

export const syncTalentsInfoQueue = new Queue("syncTalentsInfo", { connection });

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
