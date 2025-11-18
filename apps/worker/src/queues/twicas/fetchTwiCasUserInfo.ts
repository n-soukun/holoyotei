import { Queue, QueueEvents, Worker } from "bullmq";
import { connection } from "../../lib/ioredis.js";

import { prisma } from "../../lib/prisma.js";
import { twicasClient } from "../../lib/twicas.js";
import { Prisma } from "@holoyotei/db";

export interface fetchTwiCasUserInfoJobData {
    userId: string;
}

export const fetchTwiCasUserInfoQueue = new Queue<fetchTwiCasUserInfoJobData>("fetchTwiCasUserInfo", {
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

fetchTwiCasUserInfoQueue.setMaxListeners(100);

export const fetchTwiCasUserInfoQueueEvents = new QueueEvents("fetchTwiCasUserInfo", {
    connection,
});

export const fetchTwiCasUserInfoWorker = new Worker<fetchTwiCasUserInfoJobData>(
    "fetchTwiCasUserInfo",
    async (job) => {
        const userId = job.data.userId;

        const dbChannel = await prisma.youTubeChannel.findUnique({
            where: {
                platform_channelId: {
                    platform: "TwitCasting",
                    channelId: userId,
                },
            },
            select: {
                id: true,
            },
        });

        if (!dbChannel) {
            job.log(`[ERROR] TwiCasユーザーID: ${userId} はDBに存在しません`);
            return;
        }

        const response = await twicasClient.getUserInfo(userId);
        const body = response.data;

        const data: Prisma.YouTubeChannelUpdateInput = {
            channelId: body.user.id,
            customUrl: body.user.screen_id,
            title: body.user.name,
            icon: body.user.image,
            url: `https://twitcasting.tv/${body.user.screen_id}`,
            subscriberCount: body.supporter_count,
        };

        await prisma.youTubeChannel.update({
            where: { id: dbChannel.id },
            data,
        });

        job.log(`TwiCasユーザーID: ${userId} の情報を更新しました`);
    },
    {
        connection,
        autorun: false,
    }
);
