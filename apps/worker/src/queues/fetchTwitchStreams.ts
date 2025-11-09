import { Queue, Worker } from "bullmq";
import { connection } from "../lib/ioredis.js";

import * as twitch from "@holoyotei/twitch";
import { prisma } from "../lib/prisma.js";

export const fetchTwitchStreamsQueue = new Queue("fetchTwitchStreams", {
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

export const fetchTwitchStreamsWorker = new Worker(
    "fetchTwitchStreams",
    async (_) => {
        const channels = await prisma.youTubeChannel.findMany({
            where: {
                platform: "Twitch",
            },
        });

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
                        topic: {
                            connectOrCreate: {
                                where: {
                                    topic: `program-Twitch_${stream.id}`,
                                },
                                create: {
                                    topic: `program-Twitch_${stream.id}`,
                                },
                            },
                        },
                    };

                    await prisma.program.upsert({
                        where: {
                            platform_videoId: {
                                platform: "Twitch",
                                videoId: stream.id,
                            },
                        },
                        create: data,
                        update: data,
                    });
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
