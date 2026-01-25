import { Queue, Worker } from "bullmq";
import { connection } from "../../lib/ioredis.js";

import * as twitch from "@holoyotei/twitch";
import { prisma } from "../../lib/prisma.js";
import { createProgram } from "../../services/program.js";

export const syncTwitchProgramsQueue = new Queue("syncTwitchPrograms", {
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

export const syncTwitchProgramsWorker = new Worker(
    "syncTwitchPrograms",
    async (job) => {
        const channels = await prisma.youTubeChannel.findMany({
            where: {
                platform: "Twitch",
            },
        });
        job.log(channels.length + "件のチャンネルを取得");

        const twitchPrograms = await prisma.program.findMany({
            where: {
                platform: "Twitch",
                status: 1,
            },
            select: {
                videoId: true,
                actualStartTime: true,
            },
        });
        job.log(twitchPrograms.length + "件の既存のプログラムを取得");

        const idList = channels.map((channel) => channel.channelId);

        let newProgramIdList = [];
        const chankSize = 100;
        for (let i = 0; i < idList.length; i += chankSize) {
            const idListChunk = idList.slice(i, i + chankSize);

            const streams = await twitch.getStreams({
                user_id: idListChunk,
                first: 100,
            });

            for (const stream of streams.data) {
                try {
                    newProgramIdList.push(stream.id);
                    const talentId = channels.find((c) => c.channelId === stream.user_id)?.talentId;
                    if (!talentId) {
                        continue;
                    }

                    const data = {
                        videoId: stream.id,
                        title: stream.title,
                        description: "",
                        url: `https://www.twitch.tv/${stream.user_login}`,
                        thumbnail: stream.thumbnail_url.replace("{width}", "320").replace("{height}", "180"),
                        status: 1,
                        platform: "Twitch",
                        scheduledStartTime: new Date(stream.started_at),
                        actualStartTime: new Date(stream.started_at),
                        concurrentViewers: stream.viewer_count,
                        talent: {
                            connect: {
                                id: talentId,
                            },
                        },
                    };

                    await createProgram(data, data, (message: string) => {
                        job.log(message);
                    });
                    job.log("プログラムを作成または更新: " + data.videoId);
                } catch (error) {
                    console.error(`Error upserting stream ${stream.id}:`, error);
                    continue;
                }
            }
        }

        // 配信が終了したものを更新
        const endedPrograms = twitchPrograms.filter((program) => !newProgramIdList.includes(program.videoId));
        for (const program of endedPrograms) {
            await prisma.program.updateMany({
                where: {
                    platform: "Twitch",
                    videoId: program.videoId,
                    status: 1,
                },
                data: {
                    status: 2, // 終了
                    actualEndTime: new Date(),
                    duration: Math.floor((Date.now() - (program.actualStartTime?.getTime() || Date.now())) / 1000),
                    isEmbeddable: false,
                },
            });
        }
    },
    {
        connection,
        autorun: false,
    }
);
