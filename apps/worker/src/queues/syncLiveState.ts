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
        const oneHourAgo = new Date(Date.now() + 60 * 60 * 1000);
        // ライブ中 or 1時間以内に開始する予定の番組
        const programs = await prisma.program.findMany({
            where: {
                OR: [{ status: 1 }, { status: 0, scheduledStartTime: { lte: oneHourAgo } }],
            },
            orderBy: {
                scheduledStartTime: "asc",
            },
            select: {
                videoId: true,
            },
        });

        // 直近5件のアーカイブを取得
        const archives = await prisma.program.findMany({
            where: {
                status: 2,
            },
            orderBy: {
                actualEndTime: "desc",
            },
            select: {
                videoId: true,
            },
            take: 5,
        });
        programs.push(...archives);

        // APIを効率よく使うため、50件に満たない場合は開始予定の番組を追加で取得
        const addtionalSchedules = await prisma.program.findMany({
            where: {
                videoId: {
                    notIn: programs.map((p) => p.videoId),
                },
                status: 0,
            },
            orderBy: {
                scheduledStartTime: "asc",
            },
            select: {
                videoId: true,
            },
            take: 50 - programs.length,
        });
        programs.push(...addtionalSchedules);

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
