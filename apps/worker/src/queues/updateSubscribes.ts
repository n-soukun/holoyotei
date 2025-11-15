import { Queue, QueueEvents, Worker } from "bullmq";
import { connection } from "../lib/ioredis.js";
import { prisma } from "../lib/prisma.js";
import { subscribeYouTubeChannelFeedQueue } from "./subscribeYouTubeChannelFeed.js";
import * as twitch from "@holoyotei/twitch";
import env from "../env.js";
import { twicasClient } from "../lib/twicas.js";
import { WebHook as TwitCastingWebHook } from "twicas-api";

export const updateSubscribesQueue = new Queue("updateSubscribes", {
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

export const updateSubscribesWorker = new Worker(
    "updateSubscribes",
    async (job) => {
        if (env.API_HOST === "localhost") {
            job.log("ローカルホスト環境のため、購読の更新をスキップします。");
            return;
        }

        /*-- YouTubeチャンネルの購読を更新 --*/
        await updateYouTubeSubscriptions(async (message) => {
            await job.log(message);
        });

        /*--- Twitchチャンネルの購読を更新 ---*/
        await updateTwitchSubscriptions(async (message) => {
            await job.log(message);
        });

        /*--- ツイキャスチャンネルの購読を更新 ---*/
        await updateTwitCastingSubscriptions(async (message) => {
            await job.log(message);
        });
    },
    {
        connection,
        autorun: false,
    }
);

type logger = (message: string) => Promise<void>;

async function updateYouTubeSubscriptions(log: logger) {
    log("YouTubeチャンネルを取得中...");
    const channels = await prisma.youTubeChannel.findMany({
        where: {
            platform: "YouTube",
        },
    });

    log(`${channels.length}件のチャンネルを取得しました。`);

    // PubSubHubBub に登録
    log("チャンネルを購読キューに追加中...");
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
    log("チャンネルの購読キューへの追加が完了しました。");
}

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

    // Twitchチャンネルごとに購読を確認・更新
    for (const channel of twitchChannels) {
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

async function updateTwitCastingSubscriptions(log: logger) {
    log("ツイキャスチャンネルを取得中...");
    const twicasChannels = await prisma.youTubeChannel.findMany({
        where: {
            platform: "TwitCasting",
        },
    });

    log(`${twicasChannels.length}件のツイキャスチャンネルを取得しました。`);

    if (twicasChannels.length === 0) {
        log("ツイキャスチャンネルが存在しないため、購読の更新を終了します。");
        return;
    }

    // 既存の購読を取得
    let twicasSubscriptions: TwitCastingWebHook[] = [];
    let subscriptionsRes = await twicasClient.getWebHookList();
    if (subscriptionsRes.data.all_count > subscriptionsRes.data.webhooks.length) {
        twicasSubscriptions = [...subscriptionsRes.data.webhooks];
        while (twicasSubscriptions.length < subscriptionsRes.data.all_count) {
            subscriptionsRes = await twicasClient.getWebHookList({
                offset: twicasSubscriptions.length,
            });
            twicasSubscriptions.push(...subscriptionsRes.data.webhooks);
        }
    }

    log(`既存のツイキャス購読を${twicasSubscriptions.length}件取得しました。`);

    // Twitchチャンネルごとに購読を確認・更新
    for (const channel of twicasChannels) {
        const hasStartSubscription = twicasSubscriptions.some((sub) => {
            return sub.user_id === channel.channelId && sub.event === "livestart";
        });
        if (!hasStartSubscription) {
            log(`チャンネルID ${channel.channelId} の配信開始の購読が存在しません。新規購読を作成します。`);
            await twicasClient.registerWebHook({
                user_id: channel.channelId,
                events: ["livestart"],
            });
            log(`チャンネルID ${channel.channelId} の配信開始の購読を作成しました。`);
        }

        const hasEndSubscription = twicasSubscriptions.some((sub) => {
            return sub.user_id === channel.channelId && sub.event === "liveend";
        });
        if (!hasEndSubscription) {
            log(`チャンネルID ${channel.channelId} の配信終了の購読が存在しません。新規購読を作成します。`);
            await twicasClient.registerWebHook({
                user_id: channel.channelId,
                events: ["liveend"],
            });
            log(`チャンネルID ${channel.channelId} の配信終了の購読を作成しました。`);
        }
    }

    // 不要な購読の削除
    for (const sub of twicasSubscriptions) {
        const isChannelInDB = twicasChannels.some((channel) => channel.channelId === sub.user_id);
        if (!isChannelInDB) {
            log(`チャンネルID ${sub.user_id} の購読は不要です。購読ID ${sub.id} を削除します。`);
            await twicasClient.removeWebHook({
                user_id: sub.user_id,
                events: [sub.event],
            });
            log(`購読ID ${sub.id} を削除しました。`);
        }
    }
}
