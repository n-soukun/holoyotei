import { Logger, ILogObj } from "tslog";
import { FlowProducer } from "bullmq";
import { workers } from "./queues/index.js";
import { deleteOldProgramsQueue } from "./queues/deleteOldPrograms.js";
import { syncTalentsInfoQueue } from "./queues/syncTalentsInfo.js";
import { registerTwitchEventSubQueue, syncTwitchProgramsQueue } from "./queues/twitch/index.js";
import { registerTwiCasWebHookQueue, syncTwiCasProgramsQueue } from "./queues/twicas/index.js";
import { fetchYouTubeLiveScheduleQueue } from "./queues/youtube/fetchYouTubeLiveSchedule.js";
import { syncYouTubeProgramsQueue } from "./queues/youtube/syncYouTubePrograms.js";
import { registerYouTubePubSubQueue } from "./queues/youtube/registerYouTubePubSub.js";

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
    //---- 1分ごとに実行 ----------------//

    // YouTubeプログラムの同期
    await syncYouTubeProgramsQueue.upsertJobScheduler("every-1-minute-sync-youtube-programs", {
        pattern: "0 * * * * *",
    });

    //---- 15分ごとに実行 ----------------//

    // TwiCasプログラムの同期
    await syncTwiCasProgramsQueue.upsertJobScheduler("every-15-minutes-sync-twicas-programs", {
        pattern: "0 */15 * * * *",
    });

    // Twitchプログラムの同期
    await syncTwitchProgramsQueue.upsertJobScheduler("every-15-minutes-sync-twitch-programs", {
        pattern: "0 */15 * * * *",
    });

    //---- 1時間ごとに実行 ----------------//

    // YouTubeライブ配信スケジュールの取得
    await fetchYouTubeLiveScheduleQueue.upsertJobScheduler("every-hour-fetch-youtube-live-schedule", {
        pattern: "0 0 * * * *",
    });

    // タレント情報の更新
    await syncTalentsInfoQueue.upsertJobScheduler("every-hour-sync-talents-info", {
        pattern: "0 0 * * * *",
    });

    //---- 1日ごとに実行 ----------------//

    // PubSubHubbubの購読更新
    await registerYouTubePubSubQueue.upsertJobScheduler("every-day-register-youtube-pubsub", {
        pattern: "0 0 0 * * *",
    });

    // EventSubの購読更新
    await registerTwitchEventSubQueue.upsertJobScheduler("every-day-register-twitch-eventsub", {
        pattern: "0 0 0 * * *",
    });

    // TwitCastingのWebHook登録更新
    await registerTwiCasWebHookQueue.upsertJobScheduler("every-day-register-twicas-webhook", {
        pattern: "0 0 0 * * *",
    });

    // 古いプログラムの削除
    await deleteOldProgramsQueue.upsertJobScheduler("every-day-delete-old-programs", {
        pattern: "0 0 0 * * *",
    });
}
