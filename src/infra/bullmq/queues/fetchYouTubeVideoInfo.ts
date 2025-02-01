import { Queue, Worker } from "bullmq";
import { youtube } from "@googleapis/youtube";
import { connection } from "../../db/ioredis";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";
import { Program } from "@/core/entities/Program";
import { StreamingPlatform } from "@/core/enums/program/StreamingPlatform";
import { ProgramStatus } from "@/core/enums/program/ProgramStatus";
import { CreateProgramDTO } from "@/core/dtos/program/CreateProgramDTO";
import { createPrismaClient } from "@/infra/db/prisma";
import { YTChannelsRepository } from "@/infra/db/prisma/repositories/YTChannelsRepository";
import moment from "moment";

export interface fetchYouTubeVideoInfoJobData {
    videoIdList: string[];
}

export const fetchYouTubeVideoInfoQueue = new Queue<fetchYouTubeVideoInfoJobData>("fetchYouTubeVideoInfo", {
    connection,
});

export const fetchYouTubeVideoInfoWorker = new Worker<fetchYouTubeVideoInfoJobData>(
    "fetchYouTubeVideoInfo",
    async (job) => {
        const data = job.data;

        // Fetch YouTube Videos Info
        const youtubeClient = youtube({
            version: "v3",
            auth: process.env.YOUTUBE_API_KEY,
        });

        const response = await youtubeClient.videos.list({
            part: ["snippet", "statistics", "id", "liveStreamingDetails", "contentDetails"],
            id: data.videoIdList,
        });

        // 削除された動画を抽出
        const deletedItems = data.videoIdList.filter(
            (videoId) => !response.data.items?.some((item) => item.id === videoId)
        );

        for (let i = 0; i < deletedItems.length; i++) {
            const videoId = deletedItems[i];
            const prisma = createPrismaClient();
            const programRepo = new ProgramsRepository(prisma);
            const program = await programRepo.findByVideoId(videoId, "relation");
            if (!program) continue;

            await programRepo.delete(program.id);
        }

        // ライブ配信のみを抽出
        const items = response.data.items?.filter((item) => item.liveStreamingDetails !== undefined);
        if (!items || items.length === 0) return;

        const prisma = createPrismaClient();
        const programRepo = new ProgramsRepository(prisma);
        const ytChannelRepo = new YTChannelsRepository(prisma);

        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            const program = await programRepo.findByVideoId(item.id!, "relation");
            const channel = await ytChannelRepo.findByChannelId(item.snippet?.channelId!, "relation");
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
                scheduledEndTime: item.liveStreamingDetails?.scheduledEndTime
                    ? new Date(item.liveStreamingDetails?.scheduledEndTime)
                    : null,
                actualStartTime: item.liveStreamingDetails?.actualStartTime
                    ? new Date(item.liveStreamingDetails?.actualStartTime)
                    : null,
                actualEndTime: item.liveStreamingDetails?.actualEndTime
                    ? new Date(item.liveStreamingDetails?.actualEndTime)
                    : null,
                concurrentViewers: Number(item.liveStreamingDetails?.concurrentViewers) ?? null,
                viewCount: Number(item.statistics?.viewCount) ?? null,
                duration: duration,
                talents: [channel.talent],
            };

            if (!program) {
                const newProgram = new Program(createData);
                await programRepo.save(newProgram);
            } else {
                const updated = program.update(createData);
                await programRepo.save(updated);
            }
        }
    },
    {
        connection,
        autorun: false,
    }
);
