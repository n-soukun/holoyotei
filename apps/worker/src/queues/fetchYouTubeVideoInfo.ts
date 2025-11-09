import moment from "moment";
import { Queue, Worker } from "bullmq";
import { Prisma } from "@holoyotei/db";
import { connection } from "../lib/ioredis.js";
import { prisma } from "../lib/prisma.js";
import { youtubeClient } from "../lib/youtube.js";
import { NoticeEventName, sendNoticeService } from "../services/sendNotice.js";

const nullableDate = (date?: string | null) => (date ? new Date(date) : null);
const nullableNumber = (num?: string | null) => (num ? Number(num) : null);

export interface fetchYouTubeVideoInfoJobData {
    videoIdList: string[];
}

export const fetchYouTubeVideoInfoQueue = new Queue<fetchYouTubeVideoInfoJobData>("fetchYouTubeVideoInfo", {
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

fetchYouTubeVideoInfoQueue.setMaxListeners(100);

export const fetchYouTubeVideoInfoWorker = new Worker<fetchYouTubeVideoInfoJobData>(
    "fetchYouTubeVideoInfo",
    async (job) => {
        job.log("[INFO] 動画情報を取得します");

        // YouTubeDataAPIから動画一覧を取得
        const response = await youtubeClient.videos.list({
            part: ["snippet", "statistics", "status", "id", "liveStreamingDetails", "contentDetails"],
            id: job.data.videoIdList,
        });
        const videoList = response.data.items;
        if (!videoList) {
            job.log("[ERROR] 動画情報の取得に失敗しました");
            return;
        }
        job.log(`[INFO] 動画情報を取得しました: ${videoList.length}件`);

        // アクセスできない動画を削除
        const deletedItems = job.data.videoIdList.filter((videoId) => !videoList.some((item) => item.id === videoId));
        if (deletedItems.length > 0) {
            await prisma.program.deleteMany({
                where: {
                    videoId: {
                        in: deletedItems,
                    },
                    platform: "YouTube",
                },
            });
        }

        // ライブ配信のみを抽出
        const LiveStreams = videoList.filter((item) => item.liveStreamingDetails !== undefined);
        if (!LiveStreams || LiveStreams.length === 0) return;
        job.log(`[INFO] ライブ配信を抽出しました: ${LiveStreams.length}件`);

        for (const item of LiveStreams) {
            // タレントとコラボタレントの取得
            const colaboTalentsHandle = item.snippet?.description?.match(/@\w+/g) ?? [];
            const [channel, colaboChannels] = await prisma.$transaction([
                prisma.youTubeChannel.findUnique({
                    where: {
                        platform_channelId: {
                            channelId: item.snippet!.channelId!,
                            platform: "YouTube",
                        },
                    },
                    include: { talent: true },
                }),
                prisma.youTubeChannel.findMany({
                    where: {
                        customUrl: {
                            in: colaboTalentsHandle.map((s) => s.trim().toLocaleLowerCase()),
                        },
                        platform: "YouTube",
                    },
                    include: { talent: true },
                }),
            ]);
            if (!channel || !channel.talent) continue;

            // メインタレントの抽出
            const talent = channel.talent;
            job.log(`[INFO] タレントを取得しました: ${talent.nameJp}`);

            // コラボタレントの抽出
            const colaboTalents = colaboChannels
                .map((c) => c.talent)
                .filter((t) => t !== null)
                .filter((t) => !t.isGroup && t.id !== talent.id); // グループは除外、自分自身も除外
            if (colaboTalents.length === 0) {
                job.log(`[INFO] 関連タレントが見つかりませんでした`);
            } else {
                job.log(
                    `[INFO] 関連タレントを取得しました: ${colaboTalents.map((talent) => talent!.nameJp).join(", ")}`
                );
            }

            // 配信状態の判定
            let programStatus;
            if (item.liveStreamingDetails?.actualEndTime) {
                programStatus = 2; // 終了
            } else if (item.liveStreamingDetails?.actualStartTime) {
                programStatus = 1; // ライブ中
            } else {
                programStatus = 0; // 配信予定
            }

            // 動画の長さ
            const duration = item.contentDetails?.duration
                ? moment.duration(item.contentDetails.duration).asSeconds()
                : null;

            // 開始予定時刻
            const scheduledStartTime =
                item.liveStreamingDetails?.scheduledStartTime ??
                item.liveStreamingDetails?.actualStartTime ??
                new Date();

            const createData: Prisma.ProgramCreateInput = {
                videoId: item.id!,
                title: item.snippet?.title ?? "",
                description: item.snippet?.description ?? "",
                url: `https://www.youtube.com/watch?v=${item.id}`,
                thumbnail: item.snippet?.thumbnails?.medium?.url ?? "",
                status: programStatus,
                platform: "YouTube",
                scheduledStartTime: new Date(scheduledStartTime),
                scheduledEndTime: nullableDate(item.liveStreamingDetails?.scheduledEndTime),
                actualStartTime: nullableDate(item.liveStreamingDetails?.actualStartTime),
                actualEndTime: nullableDate(item.liveStreamingDetails?.actualEndTime),
                concurrentViewers: nullableNumber(item.liveStreamingDetails?.concurrentViewers),
                viewCount: nullableNumber(item.statistics?.viewCount),
                isEmbeddable: item.status?.embeddable ?? true,
                duration: duration,
                talent: {
                    connect: { id: talent.id },
                },
            };

            if (item.id === undefined || item.id === null) {
                job.log(`[WARN] 動画IDが不明なためスキップします`);
                continue;
            }

            // 前のデータを取得してからDBに保存
            const [oldProgram, newProgram] = await prisma.$transaction([
                prisma.program.findUnique({
                    where: {
                        platform_videoId: {
                            platform: "YouTube",
                            videoId: item.id,
                        },
                    },
                    select: {
                        status: true,
                    },
                }),
                prisma.program.upsert({
                    where: {
                        platform_videoId: {
                            platform: "YouTube",
                            videoId: item.id,
                        },
                    },
                    create: {
                        ...createData,
                        colaboTalents: {
                            connect: [...colaboTalents],
                        },
                    },
                    update: {
                        ...createData,
                        colaboTalents: {
                            set: [...colaboTalents.map((t) => ({ id: t!.id }))],
                        },
                    },
                    include: {
                        talent: true,
                    },
                }),
            ]);

            //-- トピックの作成 --//
            if (!oldProgram) {
                const topicName = "program-YouTube_" + newProgram.id;
                await prisma.webPushTopic.create({
                    data: {
                        topic: topicName,
                        program: {
                            connect: { id: newProgram.id },
                        },
                    },
                });
                job.log(`[INFO] トピックを作成しました: ${topicName}`);
            }

            //-- 通知送信処理 --//
            if (!oldProgram && newProgram.status === 0) {
                job.log(`[INFO] 配信予約の通知を送信します: ${newProgram.title}`);
                await sendNoticeService(NoticeEventName.ProgramCreate, newProgram, talent);
            } else if ((!oldProgram || oldProgram?.status === 0) && newProgram.status === 1) {
                job.log(`[INFO] 配信開始の通知を送信します: ${newProgram.title}`);

                // 作成時刻と配信予定時刻の差が15分以内の場合はゲリラ配信として扱う
                const isGuerrilla =
                    Math.abs(newProgram.scheduledStartTime.getTime() - newProgram.createdAt.getTime()) <=
                    15 * 60 * 1000;
                if (isGuerrilla) {
                    job.log(`[INFO] ゲリラ配信として扱います: ${newProgram.title}`);
                    await sendNoticeService(NoticeEventName.GuerrillaProgramStart, newProgram, talent);
                } else {
                    await sendNoticeService(NoticeEventName.ProgramStart, newProgram, talent);
                }
            }
        }
    },
    {
        connection,
        autorun: false,
    }
);
