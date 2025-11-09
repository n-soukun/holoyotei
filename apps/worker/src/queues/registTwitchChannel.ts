import { Queue, Worker } from "bullmq";
import { connection } from "../lib/ioredis.js";

import * as twitch from "@holoyotei/twitch";
import { prisma } from "../lib/prisma.js";

export interface registTwitchChannelJobData {
    talentId: number;
    loginName: string;
}

export const registTwitchChannelQueue = new Queue("registTwitchChannel", {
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

export const registTwitchChannelWorker = new Worker(
    "registTwitchChannel",
    async (job) => {
        const user = await twitch.getUsers({
            login: job.data.loginName,
        });

        if (user.data.length === 0) {
            throw new Error(`Twitchユーザー ${job.data.loginName} が見つかりません。`);
        }

        const channelInfo = user.data[0]!;

        await prisma.youTubeChannel.upsert({
            where: {
                platform_channelId: {
                    platform: "Twitch",
                    channelId: channelInfo.id,
                },
            },
            create: {
                talentId: job.data.talentId,
                platform: "Twitch",
                channelId: channelInfo.id,
                customUrl: channelInfo.login,
                title: channelInfo.display_name,
                icon: channelInfo.profile_image_url,
                url: `https://www.twitch.tv/${channelInfo.login}`,
                subscriberCount: 0,
                callbackUrl: "",
            },
            update: {},
        });

        job.log(`Twitchチャンネル ${channelInfo.display_name} を登録しました。`);
    },
    {
        connection,
        autorun: false,
    }
);
