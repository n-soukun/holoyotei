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
        const data = job.data;

        // YouTubeDataAPIから動画一覧を取得
        const response = await youtubeClient.videos.list({
            part: ["snippet", "statistics", "id", "liveStreamingDetails", "contentDetails"],
            id: data.videoIdList,
        });
        const videoList = response.data.items;
        if (!videoList) {
            job.log("[ERROR] 動画情報の取得に失敗しました");
            return;
        }
        job.log(`[INFO] 動画情報を取得しました: ${videoList.length}件`);

        // アクセスできない動画を削除
        const deletedItems = data.videoIdList.filter((videoId) => !videoList.some((item) => item.id === videoId));
        const programsToDelete = await prisma.program.findMany({
            where: {
                videoId: {
                    in: deletedItems,
                },
            },
            select: {
                id: true,
            },
        });
        if (programsToDelete.length > 0) {
            await prisma.program.deleteMany({
                where: {
                    id: {
                        in: programsToDelete.map((p) => p.id),
                    },
                },
            });
        }

        // ライブ配信のみを抽出
        const LiveStreams = videoList.filter((item) => item.liveStreamingDetails !== undefined);
        if (!LiveStreams || LiveStreams.length === 0) return;
        job.log(`[INFO] ライブ配信を抽出しました: ${LiveStreams.length}件`);

        for (let i = 0; i < LiveStreams.length; i++) {
            const item = LiveStreams[i];
            if (!item) continue;
            const oldProgram = await prisma.program.findUnique({
                where: {
                    videoId: item.id!,
                },
                include: {
                    talent: true,
                    colaboTalents: true,
                },
            });

            // タレントの取得
            const channel = await prisma.youTubeChannel.findUnique({
                where: { channelId: item.snippet!.channelId! },
                include: { talent: true },
            });
            if (!channel || !channel.talent) continue;
            const talent = channel.talent;
            job.log(`[INFO] タレントを取得しました: ${talent.nameJp}`);

            // 関連タレントの取得
            const colaboTalentsHandle = item.snippet?.description?.match(/@\w+/g) ?? [];
            const colaboChannels = await prisma.youTubeChannel.findMany({
                where: {
                    customUrl: {
                        in: colaboTalentsHandle.map((s) => s.trim().toLocaleLowerCase()),
                    },
                },
                include: { talent: true },
            });
            const colaboTalents = colaboChannels
                .map((c) => c.talent)
                .filter((t) => t !== null)
                .filter((t) => !t.isGroup && t.id !== talent.id);
            if (colaboTalents.length === 0) {
                job.log(`[INFO] 関連タレントが見つかりませんでした`);
            } else {
                job.log(
                    `[INFO] 関連タレントを取得しました: ${colaboTalents.map((talent) => talent!.nameJp).join(", ")}`
                );
            }

            const programStatus = (() => {
                if (item.liveStreamingDetails?.actualEndTime) {
                    return 2; // 終了
                } else if (item.liveStreamingDetails?.actualStartTime) {
                    return 1; // ライブ中
                } else {
                    return 0; // 配信予定
                }
            })();

            const duration = item.contentDetails?.duration
                ? moment.duration(item.contentDetails.duration).asSeconds()
                : null;

            const scheduledStartTime =
                item.liveStreamingDetails?.scheduledStartTime ?? item.liveStreamingDetails?.actualStartTime;

            const createData: Prisma.ProgramCreateInput = {
                videoId: item.id!,
                title: item.snippet?.title ?? "",
                description: item.snippet?.description ?? "",
                url: `https://www.youtube.com/watch?v=${item.id}`,
                thumbnail: item.snippet?.thumbnails?.medium?.url ?? "",
                status: programStatus,
                platform: "YouTube",
                scheduledStartTime: scheduledStartTime ? new Date(scheduledStartTime) : new Date(),
                scheduledEndTime: nullableDate(item.liveStreamingDetails?.scheduledEndTime),
                actualStartTime: nullableDate(item.liveStreamingDetails?.actualStartTime),
                actualEndTime: nullableDate(item.liveStreamingDetails?.actualEndTime),
                concurrentViewers: nullableNumber(item.liveStreamingDetails?.concurrentViewers),
                viewCount: nullableNumber(item.statistics?.viewCount),
                duration: duration,
                talent: {
                    connect: { id: talent.id },
                },
                colaboTalents: {
                    connect: [...colaboTalents],
                },
            };

            let newProgram;
            if (!oldProgram) {
                //---- プログラムの新規作成 ----//
                newProgram = await prisma.program.create({
                    data: createData,
                    include: {
                        talent: true,
                    },
                });
                job.log(`[INFO] プログラムを作成しました: ${createData.title}`);
            } else {
                //---- プログラムの更新 ----//
                // 切断するコラボタレントを特定
                const colaboTalentsToDisconnect = oldProgram.colaboTalents.filter((t) => {
                    return !colaboTalents.some((ct) => ct!.id === t.id);
                });

                newProgram = await prisma.program.update({
                    where: {
                        id: oldProgram.id,
                    },
                    data: {
                        ...createData,
                        colaboTalents: {
                            connect: [...colaboTalents],
                            disconnect: [...colaboTalentsToDisconnect.map((t) => ({ id: t.id }))],
                        },
                    },
                    include: {
                        talent: true,
                    },
                });
                job.log(`[INFO] プログラムを更新しました: ${createData.title}`);
            }

            //-- 通知送信処理 --//
            if (!oldProgram && newProgram.status === 0) {
                job.log(`[INFO] 配信予約の通知を送信します: ${newProgram.title}`);
                await sendNoticeService(NoticeEventName.ProgramCreate, newProgram, talent);
            } else if (
                (oldProgram?.status === 0 && newProgram.status !== 1) ||
                (!oldProgram && newProgram.status === 1)
            ) {
                job.log(`[INFO] 配信開始の通知を送信します: ${newProgram.title}`);

                // 配信開始時刻が現在時刻を過ぎているもしくは15分以内に開始された場合はゲリラ配信として扱う
                const isGuerrilla =
                    newProgram.actualStartTime &&
                    newProgram.scheduledStartTime &&
                    (newProgram.actualStartTime > newProgram.scheduledStartTime ||
                        newProgram.actualStartTime.getTime() - newProgram.scheduledStartTime.getTime() <
                            15 * 60 * 1000);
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
