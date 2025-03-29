import { Queue, Worker } from "bullmq";
import { connection } from "@/infra/db/ioredis";
import { TakeDBSnapshot } from "@/infra/db/prisma/backup";

export const takeDBSnapshotQueue = new Queue("takeDBSnapshot", {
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

export const takeDBSnapshotWorker = new Worker(
    "takeDBSnapshot",
    async (job) => {
        await TakeDBSnapshot((mes) => job.log(mes));
    },
    {
        connection,
        autorun: false,
    }
);
