import moment from "moment";
import { Queue, Worker } from "bullmq";
import { Prisma } from "@holoyotei/db";
import { connection } from "../../lib/ioredis.js";
import { prisma } from "../../lib/prisma.js";
import { youtubeClient } from "../../lib/youtube.js";
import { createProgram, deletePrograms } from "../../services/program.js";

// ヘルパー関数
const strToDate = (date?: string | null) => (date ? new Date(date) : null);
const strToNumber = (num?: string | null) => (num ? Number(num) : null);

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

        // アクセスできなかった動画
        const canNotAccessItems = job.data.videoIdList.filter(
            (videoId) => !videoList.some((item) => item.id === videoId)
        );

        // ライブ配信でない動画
        const notLiveItems = videoList
            .filter((item) => item.liveStreamingDetails === undefined)
            .map((item) => item.id!);

        // DBからアクセスできない動画とライブ配信でない動画を削除
        const itemsToDelete = [...new Set([...canNotAccessItems, ...notLiveItems])];
        if (itemsToDelete.length > 0) {
            // 通知トピックも一緒に削除する
            await deletePrograms({ videoId: { in: itemsToDelete }, platform: "YouTube" });
        }

        // ライブ配信のみ抽出
        const liveStreams = videoList.filter((item) => item.liveStreamingDetails !== undefined);

        // ライブ配信がない場合は終了
        if (!liveStreams || liveStreams.length === 0) {
            job.log("[INFO] ライブ配信は見つかりませんでした");
            return;
        }

        job.log(`[INFO] ライブ配信を抽出しました: ${liveStreams.length}件`);

        // ライブ配信情報をDBに保存または更新
        const failedVideoIds: string[] = [];
        for (const item of liveStreams) {
            // タレントとコラボタレントの取得
            // タレントはYouTubeチャンネルと1:1で紐づいている前提
            // コラボタレントは動画の説明文に記載されている@ハンドルネームから取得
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

            const talent = channel.talent;
            job.log(`[INFO] タレントを取得しました: ${talent.nameJp}`);

            // コラボタレントの抽出
            const colaboTalents = colaboChannels
                .map((c) => c.talent)
                .filter((t) => t !== null)
                .filter((t) => !t.isGroup && t.id !== talent.id); // グループと自分自身は除外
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

            // 動画の長さを秒単位で取得
            const duration = item.contentDetails?.duration
                ? moment.duration(item.contentDetails.duration).asSeconds()
                : null;

            // 開始予定時刻を取得
            const scheduledStartTime =
                item.liveStreamingDetails?.scheduledStartTime ??
                item.liveStreamingDetails?.actualStartTime ??
                new Date();

            if (item.id === undefined || item.id === null) {
                job.log(`[WARN] 動画IDが不明なためスキップします`);
                continue;
            }

            const createData: Prisma.ProgramCreateInput = {
                videoId: item.id,
                title: item.snippet?.title ?? "",
                description: item.snippet?.description ?? "",
                url: `https://www.youtube.com/watch?v=${item.id}`,
                thumbnail: item.snippet?.thumbnails?.medium?.url ?? "",
                status: programStatus,
                platform: "YouTube",
                scheduledStartTime: new Date(scheduledStartTime),
                scheduledEndTime: strToDate(item.liveStreamingDetails?.scheduledEndTime),
                actualStartTime: strToDate(item.liveStreamingDetails?.actualStartTime),
                actualEndTime: strToDate(item.liveStreamingDetails?.actualEndTime),
                concurrentViewers: strToNumber(item.liveStreamingDetails?.concurrentViewers),
                viewCount: strToNumber(item.statistics?.viewCount),
                isEmbeddable: item.status?.embeddable ?? true,
                duration: duration,
                talent: {
                    connect: { id: talent.id },
                },
            };

            // DBへ保存または更新。1件の失敗で残りを止めない
            try {
                await createProgram(
                    {
                        ...createData,
                        colaboTalents: {
                            connect: colaboTalents.map((t) => ({ id: t.id })),
                        },
                    },
                    {
                        ...createData,
                        colaboTalents: {
                            set: colaboTalents.map((t) => ({ id: t.id })),
                        },
                    },
                    (message: string) => {
                        job.log(message);
                    }
                );
            } catch (error) {
                job.log(`[ERROR] 番組を保存できませんでした: ${item.id} - ${error}`);
                failedVideoIds.push(item.id);
            }
        }

        // 失敗があればジョブを失敗にして、管理画面で気付けるようにする
        if (failedVideoIds.length > 0) {
            throw new Error(`番組を保存できませんでした: ${failedVideoIds.join(", ")}`);
        }
    },
    {
        connection,
        autorun: false,
    }
);
