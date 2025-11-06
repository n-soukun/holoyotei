import { Queue, Worker } from "bullmq";
import { connection } from "../lib/ioredis.js";
import { prisma } from "../lib/prisma.js";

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

        const deleteProgramIdList = await prisma.program.findMany({
            where: {
                actualEndTime: {
                    lt: oneWeekAgo,
                },
            },
            select: { id: true },
        });

        job.log(`Deleting ${deleteProgramIdList.length} old programs...`);

        // 関連するWebPushTopicも削除
        await prisma.webPushTopic.deleteMany({
            where: {
                program: {
                    some: {
                        id: {
                            in: deleteProgramIdList.map((p) => p.id),
                        },
                    },
                },
            },
        });

        // 番組データを削除
        await prisma.program.deleteMany({
            where: {
                id: {
                    in: deleteProgramIdList.map((p) => p.id),
                },
            },
        });

        job.log(`Deleted ${deleteProgramIdList.length} old programs.`);
    },
    {
        connection,
        autorun: false,
    }
);
