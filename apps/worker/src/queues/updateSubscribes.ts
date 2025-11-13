import { Queue, QueueEvents, Worker } from "bullmq";
import { connection } from "../lib/ioredis.js";
import { prisma } from "../lib/prisma.js";
import { subscribeYouTubeChannelFeedQueue } from "./subscribeYouTubeChannelFeed.js";
import * as twitch from "@holoyotei/twitch";
import env from "../env.js";

export interface updateSubscribesJobData {
    maxChannels?: number;
}

export const updateSubscribesQueue = new Queue<updateSubscribesJobData>("updateSubscribes", {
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

export const updateSubscribesQueueEvents = new QueueEvents("updateSubscribes", {
    connection,
});

export const updateSubscribesWorker = new Worker<updateSubscribesJobData>(
    "updateSubscribes",
    async (job) => {
        if (env.API_HOST === "localhost") {
            job.log("ローカルホスト環境のため、購読の更新をスキップします。");
            return;
        }

        /*-- YouTubeチャンネルの購読を更新 --*/
        job.log("YouTubeチャンネルを取得中...");
        const channels = await prisma.youTubeChannel.findMany({
            where: {
                platform: "YouTube",
            },
        });

        // for debug
        if (job.data.maxChannels) {
            channels.splice(job.data.maxChannels);
        }

        job.log(`${channels.length}件のチャンネルを取得しました。`);

        // PubSubHubBub に登録
        job.log("チャンネルを購読キューに追加中...");
        await Promise.all(
            channels.map((channel, i) =>
                subscribeYouTubeChannelFeedQueue.add(
                    "subscribe-" + channel.channelId,
                    {
                        channelId: channel.channelId,
                    },
                    { delay: i * 5_000 }
                )
            )
        );
        job.log("チャンネルの購読キューへの追加が完了しました。");

        /*--- Twitchチャンネルの購読を更新 ---*/
        job.log("Twitchチャンネルを取得中...");
        const twitchChannels = await prisma.youTubeChannel.findMany({
            where: {
                platform: "Twitch",
            },
        });

        job.log(`${twitchChannels.length}件のTwitchチャンネルを取得しました。`);

        // 既存の購読を取得
        let twitchSubscriptions: twitch.GetEventSubSubscriptionsResponse["data"] = [];
        let subscriptionsRes = await twitch.getEventSubSubscriptions();
        if (subscriptionsRes.total > subscriptionsRes.data.length) {
            twitchSubscriptions = [...subscriptionsRes.data];
            while (subscriptionsRes.pagination.cursor) {
                subscriptionsRes = await twitch.getEventSubSubscriptions({
                    after: subscriptionsRes.pagination.cursor,
                });
                twitchSubscriptions.push(...subscriptionsRes.data);
            }
        }

        job.log(`既存のTwitch購読を${twitchSubscriptions.length}件取得しました。`);

        // Twitchチャンネルごとに購読を確認・更新
        for (const channel of twitchChannels) {
            const hasOnlineSubscription = twitchSubscriptions.some((sub) => {
                return sub.condition.broadcaster_user_id === channel.channelId && sub.type === "stream.online";
            });
            if (!hasOnlineSubscription) {
                job.log(`チャンネルID ${channel.channelId} のオンライン購読が存在しません。新規購読を作成します。`);
                await twitch.createEventSubSubscription({
                    type: "stream.online",
                    version: "1",
                    condition: {
                        broadcaster_user_id: channel.channelId,
                    },
                    transport: {
                        method: "webhook",
                        callback: `https://${env.API_HOST}/callback/eventsub`,
                        secret: env.TWITCH_EVENTSUB_SECRET,
                    },
                });
                job.log(`チャンネルID ${channel.channelId} のオンライン購読を作成しました。`);
            }

            const hasOfflineSubscription = twitchSubscriptions.some((sub) => {
                return sub.condition.broadcaster_user_id === channel.channelId && sub.type === "stream.offline";
            });
            if (!hasOfflineSubscription) {
                job.log(`チャンネルID ${channel.channelId} のオフライン購読が存在しません。新規購読を作成します。`);
                await twitch.createEventSubSubscription({
                    type: "stream.offline",
                    version: "1",
                    condition: {
                        broadcaster_user_id: channel.channelId,
                    },
                    transport: {
                        method: "webhook",
                        callback: `https://${env.API_HOST}/callback/eventsub`,
                        secret: env.TWITCH_EVENTSUB_SECRET,
                    },
                });
                job.log(`チャンネルID ${channel.channelId} のオフライン購読を作成しました。`);
            }
        }

        // 不要な購読の削除
        for (const sub of twitchSubscriptions) {
            const isChannelInDB = twitchChannels.some(
                (channel) => channel.channelId === sub.condition.broadcaster_user_id
            );
            if (!isChannelInDB) {
                job.log(
                    `チャンネルID ${sub.condition.broadcaster_user_id} の購読は不要です。購読ID ${sub.id} を削除します。`
                );
                await twitch.deleteEventSubSubscription({
                    id: sub.id,
                });
                job.log(`購読ID ${sub.id} を削除しました。`);
            }
        }
    },
    {
        connection,
        autorun: false,
    }
);
