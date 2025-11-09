import { Logger, ILogObj } from "tslog";
import { workers } from "./queues/index.js";
import { everyHourQueue } from "./queues/everyHour.js";
import { everyMinutesQueue } from "./queues/everyMinutes.js";
import { updateSubscribesQueue } from "./queues/updateSubscribes.js";
import { deleteOldProgramsQueue } from "./queues/deleteOldPrograms.js";
import { fetchTwitchStreamsQueue } from "./queues/fetchTwitchStreams.js";

const log: Logger<ILogObj> = new Logger({
    name: "worker",
});

export async function startWorkers() {
    log.info("Starting workers...");
    workers.forEach((worker) => worker.run());
    startEveryJob();
    log.info("Worker started");
}

export async function shutdownWorkers() {
    log.info("Stopping workers...");
    await Promise.all(workers.map((worker) => worker.close()));
    log.info("Workers stopped");
}

async function startEveryJob() {
    // 1分ごとに実行
    await everyMinutesQueue.upsertJobScheduler("every-minutes-schedule", {
        pattern: "0 * * * * *",
    });

    //15分ごとに実行
    await fetchTwitchStreamsQueue.upsertJobScheduler("every-15-minutes-fetch-twitch-streams", {
        pattern: "0 */15 * * * *",
    });

    // 1時間ごとに実行
    await everyHourQueue.upsertJobScheduler("every-hour-schedule", {
        pattern: "0 0 * * * *",
    });

    // 1日ごとに実行
    await updateSubscribesQueue.upsertJobScheduler("every-day-update-subscribes", {
        pattern: "0 0 0 * * *",
    });
    await deleteOldProgramsQueue.upsertJobScheduler("every-day-delete-old-programs", {
        pattern: "0 0 0 * * *",
    });
}
