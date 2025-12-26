import { Queue, QueueEvents, Worker } from "bullmq";
import { connection } from "../../lib/ioredis.js";
import { prisma } from "../../lib/prisma.js";
import * as twitch from "@holoyotei/twitch";
import env from "../../env.js";
import { AxiosError } from "axios";

export const registerTwitchEventSubQueue = new Queue("registerTwitchEventSub", {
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

export const registerTwitchEventSubQueueEvents = new QueueEvents("registerTwitchEventSub", {
    connection,
});

export const registerTwitchEventSubWorker = new Worker(
    "registerTwitchEventSub",
    async (job) => {
        if (env.API_HOST === "localhost") {
            job.log("ローカルホスト環境のため、購読の更新をスキップします。");
            return;
        }

        /*--- Twitchチャンネルの購読を更新 ---*/
        await updateTwitchSubscriptions(async (message) => {
            await job.log(message);
        });
    },
    {
        connection,
        autorun: false,
    }
);

type logger = (message: string) => Promise<void>;

async function updateTwitchSubscriptions(log: logger) {
    log("Twitchチャンネルを取得中...");
    const twitchChannels = await prisma.youTubeChannel.findMany({
        where: {
            platform: "Twitch",
        },
    });

    log(`${twitchChannels.length}件のTwitchチャンネルを取得しました。`);

    if (twitchChannels.length === 0) {
        log("Twitchチャンネルが存在しないため、購読の更新を終了します。");
        return;
    }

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

    log(`既存のTwitch購読を${twitchSubscriptions.length}件取得しました。`);

    // enabled以外の購読を削除
    for (const sub of twitchSubscriptions) {
        if (sub.status !== "enabled") {
            log(`購読ID ${sub.id} の状態は ${sub.status} です。削除します。`);
            await twitch.deleteEventSubSubscription({
                id: sub.id,
            });
            log(`購読ID ${sub.id} を削除しました。`);

            // 配列からも削除
            twitchSubscriptions = twitchSubscriptions.filter((s) => s.id !== sub.id);
        }
    }

    // Twitchチャンネルごとに購読を確認・更新
    for (const channel of twitchChannels) {
        try {
            const hasOnlineSubscription = twitchSubscriptions.some((sub) => {
                return sub.condition.broadcaster_user_id === channel.channelId && sub.type === "stream.online";
            });
            if (!hasOnlineSubscription) {
                log(`チャンネルID ${channel.channelId} のオンライン購読が存在しません。新規購読を作成します。`);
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
                log(`チャンネルID ${channel.channelId} のオンライン購読を作成しました。`);
            }

            const hasOfflineSubscription = twitchSubscriptions.some((sub) => {
                return sub.condition.broadcaster_user_id === channel.channelId && sub.type === "stream.offline";
            });
            if (!hasOfflineSubscription) {
                log(`チャンネルID ${channel.channelId} のオフライン購読が存在しません。新規購読を作成します。`);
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
                log(`チャンネルID ${channel.channelId} のオフライン購読を作成しました。`);
            }
        } catch (error) {
            if (error instanceof AxiosError) {
                if (error.status === 409) {
                    log(`チャンネルID ${channel.channelId} の購読は既に存在しています。スキップします。`);
                    continue;
                }
            }
            log(
                `チャンネルID ${channel.channelId} の購読の確認・作成中にエラーが発生しました: ${
                    (error as Error).message
                }`
            );
            throw error;
        }
    }

    // 不要な購読の削除
    for (const sub of twitchSubscriptions) {
        const isChannelInDB = twitchChannels.some((channel) => channel.channelId === sub.condition.broadcaster_user_id);
        if (!isChannelInDB) {
            log(`チャンネルID ${sub.condition.broadcaster_user_id} の購読は不要です。購読ID ${sub.id} を削除します。`);
            await twitch.deleteEventSubSubscription({
                id: sub.id,
            });
            log(`購読ID ${sub.id} を削除しました。`);
        }
    }
}
