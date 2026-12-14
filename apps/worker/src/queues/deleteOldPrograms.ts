import { Queue, Worker } from "bullmq";
import { connection } from "../lib/ioredis.js";
import { deletePrograms } from "../services/program.js";

export const deleteOldProgramsQueue = new Queue("deleteOldPrograms", {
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

export const deleteOldProgramsWorker = new Worker(
    "deleteOldPrograms",
    async (job) => {
        // 1週間以上前の番組データを削除
        const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

        // 関連する通知トピックも削除する
        const count = await deletePrograms({ actualEndTime: { lt: oneWeekAgo } });
        job.log(`Deleted ${count} old programs.`);
    },
    {
        connection,
        autorun: false,
    }
);
