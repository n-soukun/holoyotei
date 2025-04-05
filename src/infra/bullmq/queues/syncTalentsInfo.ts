import { FlowProducer, Queue, Worker } from "bullmq";
import { forEachChunk } from "@/util";
import { connection } from "@/infra/db/ioredis";
import { findManyYTChannelsService } from "@/infra/factories/services";
import { syncTalentsInfoService } from "@/infra/factories/services/talent/syncTalentsInfoService";

const flowProducer = new FlowProducer();

export interface syncTalentsInfoJobData {
    step?: number;
}

export const syncTalentsInfoQueue = new Queue<syncTalentsInfoJobData>("syncTalentsInfo", {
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

export const syncTalentsInfoWorker = new Worker<syncTalentsInfoJobData>(
    "syncTalentsInfo",
    async (job) => {
        if (job.data.step === 2) {
            job.log("[INFO] step = 2");
            job.log("[INFO] syncing talents info...");
            await syncTalentsInfoService();
            job.log("[INFO] step 2 done");
        } else {
            job.log("[INFO] step = 1");
            const channels = await findManyYTChannelsService();
            if (channels.length === 0) {
                job.log("[INFO] syncTalentsInfoWorker: no channels found");
                return;
            }
            job.log(`[INFO] syncTalentsInfoWorker: found ${channels.length} channels`);
            const chunks = forEachChunk(channels, 50, (chunk) => chunk);
            await flowProducer.add({
                name: "syncTalentsInfo-step2",
                queueName: "syncTalentsInfo",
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
                children: chunks.map((chunk, i) => ({
                    name: `chunk-${i}`,
                    queueName: "fetchYouTubeChannelInfo",
                    data: {
                        channelIdList: chunk.map((channel) => channel.channelId),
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
            job.log(`[INFO] created ${chunks.length} jobs`);
            job.log("[INFO] step 1 done");
        }
    },
    {
        connection,
        autorun: false,
    }
);
