import { FlowProducer, Queue, Worker } from "bullmq";
import { connection } from "@/infra/db/ioredis";

export const flowProducer = new FlowProducer({
    connection,
});

export const everyMinutesQueue = new Queue("everyMinutes", {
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

export const everyMinutesWorker = new Worker(
    "everyMinutes",
    async (_) => {
        await flowProducer.add({
            name: "every-minutes-job",
            queueName: "syncD1Data",
            data: {
                mode: "only-changes",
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
                    name: "sync-live-state-every-min",
                    queueName: "syncLiveState",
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
    },
    {
        connection,
        autorun: false,
    }
);
