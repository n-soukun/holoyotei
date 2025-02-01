import { Queue, Worker } from "bullmq";
import { connection } from "@/infra/db/ioredis";
import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";
import { fetchYouTubeVideoInfoQueue } from "@/infra/bullmq/queues/fetchYouTubeVideoInfo";

export const syncLiveStateQueue = new Queue("syncLiveState", { connection });

export const syncLiveStateQueueWorker = new Worker(
    "syncLiveState",
    async (_) => {
        const prisma = createPrismaClient();
        const programsRepo = new ProgramsRepository(prisma);

        const programs = await programsRepo.findLiveAndSoonPrograms();

        const chankSize = 50;
        while (programs.length > 0) {
            const chank = programs.splice(0, chankSize);
            await fetchYouTubeVideoInfoQueue.add("fetch-youtube-video-info", {
                videoIdList: chank.map((program) => program.videoId),
            });
        }
    },
    {
        connection,
        autorun: false,
    }
);
