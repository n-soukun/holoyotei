import { WebPushError } from "web-push";
import { Queue, Worker } from "bullmq";
import { v4 as uuidv4 } from "uuid";
import webpush from "../lib/webpush.js";
import { connection } from "../lib/ioredis.js";
import { prisma } from "../lib/prisma.js";
import { PROGRAM_TOPIC_PREFIX, TALENT_TOPIC_PREFIX } from "../services/shared.js";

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

export const sendNotificationsWorker = new Worker<sendNotificationsJobData>(
    "sendNotifications",
    async (job) => {
        const notificationId = uuidv4();

        const isGuerrilla = job.data.isGuerrilla;
        const eventName = job.data.eventName;
        const topicList = job.data.topicIdList;
        const programTopics = topicList.filter((t) => t.startsWith(PROGRAM_TOPIC_PREFIX));
        const talentTopics = topicList.filter((t) => t.startsWith(TALENT_TOPIC_PREFIX));

        // 通知を送信する処理
        const subscriptions = await prisma.webPushSubscription.findMany({
            where: {
                OR: [
                    {
                        user: {
                            topics: {
                                some: {
                                    topic: { in: programTopics },
                                },
                            },
                        },
                    },
                    {
                        user: {
                            topics: {
                                some: {
                                    topic: { in: talentTopics },
                                },
                            },
                            notificationMyoshiStartProgram: eventName === "start" ? true : undefined,
                            notificationMyoshiCreateProgram: eventName === "create" ? true : undefined,
                        },
                    },
                    {
                        user: isGuerrilla ? { notificationGerira: true, notificationGeriraMode: "all" } : undefined,
                    },
                    {
                        user: isGuerrilla
                            ? {
                                  notificationGerira: true,
                                  notificationGeriraMode: "myoshi",
                                  topics: { some: { topic: { in: talentTopics } } },
                              }
                            : undefined,
                    },
                ],
            },
            select: {
                endpoint: true,
                p256dh: true,
                auth: true,
                user: {
                    select: {
                        locale: true,
                    },
                },
            },
        });

        job.log(`Found ${subscriptions.length} subscriptions to notify.`);

        await Promise.all(
            subscriptions.map(async (subscription) => {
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
                    title: lang === "ja" ? job.data.message.title.ja : job.data.message.title.en,
                    body: lang === "ja" ? job.data.message.body.ja : job.data.message.body.en,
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
                            // 410 (Gone) は購読が無効になった場合。別のジョブが先に消していてもよい
                            await prisma.webPushSubscription.deleteMany({ where: { endpoint: subscription.endpoint } });
                            return;
                        }
                        job.log(`Error: ${error.message}, Status Code: ${error.statusCode}`);
                    }
                    job.log(`Failed to send notification to ${subscription.endpoint}`);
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
