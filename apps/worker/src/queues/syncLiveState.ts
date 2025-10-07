import { Queue, Worker } from "bullmq";
import { connection } from "../lib/ioredis.js";
import { prisma } from "../lib/prisma.js";
import { keyv } from "../lib/keyv.js";
import { fetchYouTubeVideoInfoQueue } from "./fetchYouTubeVideoInfo.js";

export const syncLiveStateQueue = new Queue("syncLiveState", {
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

export const syncLiveStateQueueWorker = new Worker(
    "syncLiveState",
    async (_) => {
        const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
        // ライブ中 or 1時間以内に開始する予定の番組を取得
        const programs = await prisma.program.findMany({
            where: {
                OR: [{ status: 1 }, { status: 0, scheduledStartTime: { gte: oneHourAgo } }],
            },
            select: {
                videoId: true,
            },
        });

        const chankSize = 50;
        while (programs.length > 0) {
            const chank = programs.splice(0, chankSize);
            await fetchYouTubeVideoInfoQueue.add("fetch-youtube-video-info", {
                videoIdList: chank.map((program) => program.videoId),
            });
        }

        const totalLiveViewers = await prisma.program.aggregate({
            where: {
                status: 1,
            },
            _sum: {
                concurrentViewers: true,
            },
        });

        await keyv.set("TotalLiveViewers", totalLiveViewers._sum.concurrentViewers ?? 0);
    },
    {
        connection,
        autorun: false,
    }
);
