import { FlowProducer, Queue, Worker } from "bullmq";
import { connection } from "@/infra/db/ioredis";
import { holoyoteiWebClient } from "@/infra/axios/holoyotei-web";

const flowProducer = new FlowProducer({
    connection,
});

export const everyHourQueue = new Queue("everyHour", {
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

export const everyHourWorker = new Worker(
    "everyHour",
    async (_) => {
        await flowProducer.add({
            name: "every-hour-job",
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
            children: [
                {
                    name: "sync-talents-info-every-hour",
                    queueName: "syncTalentsInfo",
                    opts: {
                        removeOnComplete: {
                            age: 60 * 60, // 1時間保持,
                            count: 100, // 最大100件保持
                        },
                        removeOnFail: {
                            age: 60 * 60 * 24, // 24時間保持
                        },
                    },
                },
                {
                    name: "sync-live-schedule-every-hour",
                    queueName: "syncLiveSchedule",
                    opts: {
                        removeOnComplete: {
                            age: 60 * 60, // 1時間保持,
                            count: 100, // 最大100件保持
                        },
                        removeOnFail: {
                            age: 60 * 60 * 24, // 24時間保持
                        },
                    },
                },
            ],
        });

        // おすすめタレントのキャッシュを更新
        await holoyoteiWebClient.post("/talents/cache");
    },
    {
        connection,
        autorun: false,
    }
);
