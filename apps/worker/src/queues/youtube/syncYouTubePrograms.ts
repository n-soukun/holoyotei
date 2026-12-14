import { Queue, Worker } from "bullmq";
import { connection } from "../../lib/ioredis.js";
import { prisma } from "../../lib/prisma.js";
import { fetchYouTubeVideoInfoQueue } from "./fetchYouTubeVideoInfo.js";

export const syncYouTubeProgramsQueue = new Queue("syncYouTubePrograms", {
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

export const syncYouTubeProgramsWorker = new Worker(
    "syncYouTubePrograms",
    async (_) => {
        const oneHourLater = new Date(Date.now() + 60 * 60 * 1000);
        // ライブ中もしくは1時間以内に開始する予定の番組
        const programs = await prisma.program.findMany({
            where: {
                OR: [{ status: 1 }, { status: 0, scheduledStartTime: { lte: oneHourLater } }],
                platform: "YouTube",
            },
            orderBy: {
                scheduledStartTime: "asc",
            },
            select: {
                videoId: true,
            },
        });

        // 直近5件のアーカイブはサイトに表示されるため、更新対象に含める
        const archives = await prisma.program.findMany({
            where: {
                status: 2,
                platform: "YouTube",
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
        // （take に負の数を渡すと末尾から取得されるため、50件以上のときは取得しない）
        const remaining = Math.max(0, 50 - programs.length);
        const addtionalSchedules =
            remaining === 0
                ? []
                : await prisma.program.findMany({
                      where: {
                          videoId: {
                              notIn: programs.map((p) => p.videoId),
                          },
                          status: 0,
                          platform: "YouTube",
                      },
                      orderBy: {
                          scheduledStartTime: "asc",
                      },
                      select: {
                          videoId: true,
                      },
                      take: remaining,
                  });
        programs.push(...addtionalSchedules);

        // 動画情報取得ジョブをチャンクに分けて登録
        const chankSize = 50;
        while (programs.length > 0) {
            const chank = programs.splice(0, chankSize);
            await fetchYouTubeVideoInfoQueue.add("fetch-youtube-video-info", {
                videoIdList: chank.map((program) => program.videoId),
            });
        }
    },
    {
        connection,
        autorun: false,
    }
);
