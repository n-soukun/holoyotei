import { env } from "@/env";
import { connection } from "@/infra/db/ioredis";
import webpush, { WebPushError } from "web-push";
import { Queue, QueueEvents, Worker } from "bullmq";
import { v4 as uuidv4 } from "uuid";
import { holoyoteiWebClient } from "@/infra/axios/holoyotei-web";

export interface SubscriptionData {
    endpoint: string;
    auth: string;
    p256dh: string;
    user: {
        locale: "ja" | "en";
    };
}

export interface SubscriptionsResponse {
    subscriptions: SubscriptionData[];
    size: number;
}

export interface sendNotificationsJobData {
    topicIdList: string[];
    isGuerrilla: boolean;
    eventName: string;
    message: {
        title: {
            ja: string;
            en: string;
        };
        body: {
            ja: string;
            en: string;
        };
        icon: string;
        url: string;
    };
}

export const sendNotificationsQueue = new Queue<sendNotificationsJobData>("sendNotifications", {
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

export const sendNotificationsQueueEvents = new QueueEvents("sendNotifications", {
    connection,
});

export const sendNotificationsWorker = new Worker<sendNotificationsJobData>(
    "sendNotifications",
    async (job) => {
        const notificationId = uuidv4();

        // 通知を送信する処理
        const response = await holoyoteiWebClient.get<SubscriptionsResponse>("/web-push-subscriptions", {
            params: {
                topic: job.data.topicIdList.join(","),
                guerrilla: job.data.isGuerrilla,
                event: job.data.eventName,
            },
        });

        webpush.setVapidDetails("mailto:example@holoyotei.net", env.VAPID_PUBLIC_KEY, env.VAPID_PRIVATE_KEY);

        if (response.data.subscriptions.length === 0) {
            job.log("No subscriptions");
            return;
        }

        await Promise.all(
            response.data.subscriptions.map(async (subscription) => {
                const pushSubscription = {
                    endpoint: subscription.endpoint,
                    keys: {
                        auth: subscription.auth,
                        p256dh: subscription.p256dh,
                    },
                };

                const lang = subscription.user.locale;

                const payload = {
                    id: notificationId,
                    title: job.data.message.title[lang] ?? job.data.message.title.ja,
                    body: job.data.message.body[lang] ?? job.data.message.body.ja,
                    icon: job.data.message.icon,
                    url: job.data.message.url,
                    timestamp: Date.now(),
                };

                try {
                    job.log(`Sending notification to ${subscription.endpoint}`);
                    return await webpush.sendNotification(pushSubscription, JSON.stringify(payload));
                } catch (error) {
                    if (error instanceof WebPushError) {
                        if (error.statusCode === 410 || error.statusCode === 404) {
                            job.log(`Subscription is no longer valid: ${subscription.endpoint}`);
                            // 410 (Gone) は購読が無効になった場合
                            const formData = new FormData();
                            formData.append("endpoint", subscription.endpoint);
                            return holoyoteiWebClient.delete("/web-push-subscriptions", {
                                data: formData,
                            });
                        }
                        job.log(`Error: ${error.message}, Status Code: ${error.statusCode}`);
                    }
                    console.error(error);
                }
            })
        );
    },
    {
        connection,
        autorun: false,
    }
);
