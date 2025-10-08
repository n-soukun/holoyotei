import { FlowProducer, Queue, Worker } from "bullmq";
import { connection } from "../lib/ioredis.js";
import { syncLiveStateQueue } from "./syncLiveState.js";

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
        await syncLiveStateQueue.add("sync-live-state-every-min", {});
    },
    {
        connection,
        autorun: false,
    }
);
