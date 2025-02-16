import { Queue, Worker } from "bullmq";
import { connection } from "@/infra/db/ioredis";
import { fetchYouTubeVideoInfoQueue } from "@/infra/bullmq/queues/fetchYouTubeVideoInfo";
import { findLiveAndSoonProgramsService } from "@/infra/factories/services";
import { calcTotalLiveViewersService } from "@/infra/factories/services/program/calcTotalLiveViewers";

export const syncLiveStateQueue = new Queue("syncLiveState", { connection });

export const syncLiveStateQueueWorker = new Worker(
    "syncLiveState",
    async (_) => {
        const programs = await findLiveAndSoonProgramsService();

        const chankSize = 50;
        while (programs.length > 0) {
            const chank = programs.splice(0, chankSize);
            await fetchYouTubeVideoInfoQueue.add("fetch-youtube-video-info", {
                videoIdList: chank.map((program) => program.videoId),
            });
        }

        await calcTotalLiveViewersService();
    },
    {
        connection,
        autorun: false,
    }
);
