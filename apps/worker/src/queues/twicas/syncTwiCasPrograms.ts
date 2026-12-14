import { Queue, Worker } from "bullmq";
import { connection } from "../../lib/ioredis.js";

import { prisma } from "../../lib/prisma.js";
import { updateProgram } from "../../services/program.js";
import { fromUnixSeconds, twicasClient } from "../../lib/twicas.js";
import { Prisma } from "@holoyotei/db";

export const syncTwiCasProgramsQueue = new Queue("syncTwiCasPrograms", {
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

export const syncTwiCasProgramsWorker = new Worker(
    "syncTwiCasPrograms",
    async (job) => {
        const twicasPrograms = await prisma.program.findMany({
            where: {
                platform: "TwitCasting",
                status: 1,
            },
            select: {
                videoId: true,
                actualStartTime: true,
            },
        });

        job.log(`[INFO] TwitCastingの番組情報を同期します: ${twicasPrograms.length}件`);

        for (const program of twicasPrograms) {
            try {
                job.log(`[INFO] TwitCastingの番組情報を同期中: ${program.videoId}`);
                const movieInfo = await twicasClient.getMovieInfo(program.videoId);

                const data: Prisma.ProgramUpdateInput = {
                    videoId: movieInfo.data.movie.id,
                    title: movieInfo.data.movie.title,
                    description: "",
                    url: `https://twitcasting.tv/${movieInfo.data.broadcaster.screen_id}`,
                    thumbnail: movieInfo.data.movie.small_thumbnail,
                    status: movieInfo.data.movie.is_live ? 1 : 2,
                    platform: "TwitCasting",
                    scheduledStartTime: fromUnixSeconds(movieInfo.data.movie.created),
                    actualStartTime: fromUnixSeconds(movieInfo.data.movie.created),
                    actualEndTime: movieInfo.data.movie.is_live ? null : new Date(),
                    concurrentViewers: movieInfo.data.movie.current_view_count,
                };

                await updateProgram(
                    {
                        platform: "TwitCasting",
                        videoId: program.videoId,
                    },
                    data,
                    (message: string) => {
                        job.log(message);
                    }
                );
            } catch (error) {
                job.log(`[ERROR] TwitCastingの番組情報の同期に失敗しました: ${program.videoId} - ${error}`);
            }
        }
    },
    {
        connection,
        autorun: false,
    }
);
