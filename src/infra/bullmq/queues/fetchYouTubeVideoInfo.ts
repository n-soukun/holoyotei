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
} from "@/infra/factories/services";
import { env } from "@/env";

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
        if (!videoList) return;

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

        for (let i = 0; i < LiveStreams.length; i++) {
            const item = LiveStreams[i];
            const program = await findProgramService({ videoId: item.id! });
            const channel = await findYTChannelService(
                { channelId: item.snippet!.channelId! },
                {
                    includeRelations: true,
                }
            );
            if (!channel || !channel.talent) continue;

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

            const createData: CreateProgramDTO<"unsaved", "relation"> = {
                videoId: item.id!,
                title: item.snippet?.title ?? "",
                description: item.snippet?.description ?? "",
                url: `https://www.youtube.com/watch?v=${item.id}`,
                thumbnail: item.snippet?.thumbnails?.medium?.url ?? "",
                status: programStatus,
                platform: StreamingPlatform.YouTube,
                scheduledStartTime: new Date(item.liveStreamingDetails!.scheduledStartTime!),
                scheduledEndTime: nullableDate(item.liveStreamingDetails?.scheduledEndTime),
                actualStartTime: nullableDate(item.liveStreamingDetails?.actualStartTime),
                actualEndTime: nullableDate(item.liveStreamingDetails?.actualEndTime),
                concurrentViewers: nullableNumber(item.liveStreamingDetails?.concurrentViewers),
                viewCount: nullableNumber(item.statistics?.viewCount),
                duration: duration,
                talents: [channel.talent],
            };

            if (!program) {
                await createProgramService(createData);
            } else {
                await updateProgramService(program.id, createData);
            }
        }
    },
    {
        connection,
        autorun: false,
    }
);
