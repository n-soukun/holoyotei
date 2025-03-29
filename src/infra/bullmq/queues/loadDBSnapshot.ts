import { Queue, Worker } from "bullmq";
import { connection } from "@/infra/db/ioredis";
import { loadDBSnapshot } from "@/infra/db/prisma/backup";

export interface LoadDBSnapshotJobData {
    path: string;
}

export const loadDBSnapshotQueue = new Queue<LoadDBSnapshotJobData>("loadDBSnapshot", {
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

export const loadDBSnapshotWorker = new Worker<LoadDBSnapshotJobData>(
    "loadDBSnapshot",
    async (job) => {
        const path = job.data.path;
        job.log(`[INFO] DBスナップショットを読み込みます: ${path}`);
        await loadDBSnapshot(path, (mes) => job.log("[INFO] " + mes));
    },
    {
        connection,
        autorun: false,
    }
);
