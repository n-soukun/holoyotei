import { Queue, QueueEvents, Worker } from "bullmq";
import * as twitch from "@holoyotei/twitch";
import { connection } from "../../lib/ioredis.js";
import { prisma } from "../../lib/prisma.js";

export interface fetchTwitchUsersJobData {
    userIdList?: string[];
}

export const fetchTwitchUsersQueue = new Queue<fetchTwitchUsersJobData>("fetchTwitchUsers", {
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

fetchTwitchUsersQueue.setMaxListeners(100);

export const fetchTwitchUsersQueueEvents = new QueueEvents("fetchTwitchUsers", {
    connection,
});

export const fetchTwitchUsersWorker = new Worker<fetchTwitchUsersJobData>(
    "fetchTwitchUsers",
    async (job) => {
        const response = await twitch.getUsers({
            id: job.data.userIdList,
        });
        const channels = response.data;

        for (const channel of channels) {
            const dbChannel = await prisma.youTubeChannel.findFirst({
                where: {
                    platform: "Twitch",
                    channelId: channel.id,
                },
                select: {
                    id: true,
                },
            });

            if (!dbChannel) {
                continue;
            }

            await prisma.youTubeChannel.update({
                where: {
                    id: dbChannel.id,
                },
                data: {
                    customUrl: channel.login,
                    channelId: channel.id,
                    title: channel.display_name,
                    icon: channel.profile_image_url,
                    url: `https://www.twitch.tv/${channel.login}`,
                },
            });
        }
    },
    {
        connection,
        autorun: false,
    }
);
