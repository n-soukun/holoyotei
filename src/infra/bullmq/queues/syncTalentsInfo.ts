import { Queue, Worker } from "bullmq";
import { connection } from "@/infra/db/ioredis";
import { createPrismaClient } from "@/infra/db/prisma";
import { YTChannelsRepository } from "@/infra/db/prisma/repositories/YTChannelsRepository";
import { fetchYouTubeChannelInfoQueue, fetchYouTubeChannelInfoQueueEvents } from "./fetchYouTubeChannelInfo";
import { syncTalentsInfo } from "@/app/services/talent/syncTalentsInfo";
import { TalentsRepository } from "@/infra/db/prisma/repositories/TalentsRepository";

export const syncTalentsInfoQueue = new Queue("syncTalentsInfo", { connection });

export const syncTalentsInfoWorker = new Worker(
    "syncTalentsInfo",
    async (_) => {
        const prisma = createPrismaClient();
        const talentsRepo = new TalentsRepository(prisma);
        const ytChannelsRepo = new YTChannelsRepository(prisma);

        const channels = await ytChannelsRepo.findMany();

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

        await syncTalentsInfo(talentsRepo);
    },
    {
        connection,
        autorun: false,
    }
);
