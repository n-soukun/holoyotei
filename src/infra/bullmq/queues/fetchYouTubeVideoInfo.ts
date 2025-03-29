import moment from "moment";
import { Queue, Worker } from "bullmq";
import { youtube } from "@googleapis/youtube";
import { connection } from "../../db/ioredis";
import { StreamingPlatform } from "@/core/enums/program/StreamingPlatform";
import { ProgramStatus } from "@/core/enums/program/ProgramStatus";
import { CreateProgramDTO } from "@/core/dtos/program/CreateProgramDTO";
import {
    createProgramService,
    updateProgramService,
    deleteProgramService,
    findProgramService,
    findYTChannelService,
    findManyYTChannelsService,
} from "@/infra/factories/services";
import { env } from "@/env";
import { YouTubeVideoDescription } from "@/core/valueObjects/YouTubeVideoDescription";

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
        const youtubeClient = youtube({
            version: "v3",
            auth: env.YOUTUBE_API_KEY,
        });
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
        for await (const videoId of deletedItems) {
            const program = await findProgramService({ videoId });
            if (!program) continue;
            await deleteProgramService(program.id);
        }

        // ライブ配信のみを抽出
        const LiveStreams = videoList.filter((item) => item.liveStreamingDetails !== undefined);
        if (!LiveStreams || LiveStreams.length === 0) return;
        job.log(`[INFO] ライブ配信を抽出しました: ${LiveStreams.length}件`);

        for (let i = 0; i < LiveStreams.length; i++) {
            const item = LiveStreams[i];
            const program = await findProgramService({ videoId: item.id! });

            // タレントの取得
            const channel = await findYTChannelService(
                { channelId: item.snippet!.channelId! },
                {
                    includeRelations: true,
                }
            );
            if (!channel || !channel.talent) continue;
            const talent = channel.talent;
            job.log(`[INFO] タレントを取得しました: ${talent.nameJp}`);

            // 関連タレントの取得
            const description = new YouTubeVideoDescription(item.snippet?.description ?? "");
            const colaboTalentsHandle = description.getCustomUrlList();
            const colaboChannels = await findManyYTChannelsService(
                {
                    customUrl: colaboTalentsHandle.map((s) => s.trim().toLocaleLowerCase()),
                },
                {
                    includeRelations: true,
                }
            );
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
                    return ProgramStatus.ENDED;
                } else if (item.liveStreamingDetails?.actualStartTime) {
                    return ProgramStatus.LIVE;
                } else {
                    return ProgramStatus.SCHEDULED;
                }
            })();

            const duration = item.contentDetails?.duration
                ? moment.duration(item.contentDetails.duration).asSeconds()
                : null;

            const scheduledStartTime =
                item.liveStreamingDetails?.scheduledStartTime ?? item.liveStreamingDetails?.actualStartTime;

            const createData: CreateProgramDTO<"unsaved", "relation"> = {
                videoId: item.id!,
                title: item.snippet?.title ?? "",
                description: item.snippet?.description ?? "",
                url: `https://www.youtube.com/watch?v=${item.id}`,
                thumbnail: item.snippet?.thumbnails?.medium?.url ?? "",
                status: programStatus,
                platform: StreamingPlatform.YouTube,
                scheduledStartTime: scheduledStartTime ? new Date(scheduledStartTime) : new Date(),
                scheduledEndTime: nullableDate(item.liveStreamingDetails?.scheduledEndTime),
                actualStartTime: nullableDate(item.liveStreamingDetails?.actualStartTime),
                actualEndTime: nullableDate(item.liveStreamingDetails?.actualEndTime),
                concurrentViewers: nullableNumber(item.liveStreamingDetails?.concurrentViewers),
                viewCount: nullableNumber(item.statistics?.viewCount),
                duration: duration,
                talentId: null,
                talent,
                colaboTalents: [...colaboTalents],
            };

            if (!program) {
                await createProgramService(createData);
                job.log(`[INFO] プログラムを作成しました: ${createData.title}`);
            } else {
                await updateProgramService(program.id, {
                    ...createData,
                    scheduledStartTime: scheduledStartTime ? new Date(scheduledStartTime) : undefined,
                });
                job.log(`[INFO] プログラムを更新しました: ${createData.title}`);
            }
        }
    },
    {
        connection,
        autorun: false,
    }
);
