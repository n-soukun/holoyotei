import { Queue, Worker } from "bullmq";
import { connection } from "../../lib/ioredis.js";
import { prisma } from "../../lib/prisma.js";
import { IS_LOCAL_API_HOST } from "../../env.js";
import { twicasClient } from "../../lib/twicas.js";
import { WebHook as TwitCastingWebHook } from "twicas-api";

export const registerTwiCasWebHookQueue = new Queue("registerTwiCasWebHook", {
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

export const registerTwiCasWebHookWorker = new Worker(
    "registerTwiCasWebHook",
    async (job) => {
        if (IS_LOCAL_API_HOST) {
            job.log("ローカルホスト環境のため、購読の更新をスキップします。");
            return;
        }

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

async function updateTwitCastingSubscriptions(log: (message: string) => Promise<void>) {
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
    // 1ページ目から all_count 件に達するまで取得する（1ページで収まる場合もそのまま使う）
    let subscriptionsRes = await twicasClient.getWebHookList();
    const twicasSubscriptions: TwitCastingWebHook[] = [...subscriptionsRes.data.webhooks];
    while (twicasSubscriptions.length < subscriptionsRes.data.all_count) {
        subscriptionsRes = await twicasClient.getWebHookList({
            offset: twicasSubscriptions.length,
        });
        if (subscriptionsRes.data.webhooks.length === 0) break; // 件数が途中で変わった場合に止まらなくなるのを防ぐ
        twicasSubscriptions.push(...subscriptionsRes.data.webhooks);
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
