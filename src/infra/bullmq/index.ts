import { Worker } from "bullmq";
import { bullmqLog } from "./log";
import { fetchHololiveMembersWorker } from "./queues/fetchHololiveMembers";
import { fetchYouTubeChannelFeedWorker } from "./queues/fetchYouTubeChannelFeed";
import { fetchYouTubeChannelInfoWorker } from "./queues/fetchYouTubeChannelInfo";
import { fetchYouTubeVideoInfoWorker } from "./queues/fetchYouTubeVideoInfo";
import { subscribeYouTubeChannelFeedWorker } from "./queues/subscribeYouTubeChannelFeed";
import { syncLiveScheduleWorker } from "./queues/syncLiveSchedule";
import { syncLiveStateQueueWorker } from "./queues/syncLiveState";
import { syncTalentsInfoWorker } from "./queues/syncTalentsInfo";
import { updateSubscribesWorker } from "./queues/updateSubscribes";
import { syncD1DataQueue, syncD1DataWorker } from "./queues/syncD1Data";
import { everyHourQueue, everyHourWorker } from "./queues/everyHour";
import { everyMinutesQueue, everyMinutesWorker } from "./queues/everyMinutes";
import { sendNotificationsWorker } from "./queues/sendNotifications";
import { takeDBSnapshotWorker } from "./queues/takeDBSnapshot";
import { loadDBSnapshotWorker } from "./queues/loadDBSnapshot";

const workers: Worker[] = [
    fetchHololiveMembersWorker,
    fetchYouTubeChannelFeedWorker,
    fetchYouTubeVideoInfoWorker,
    fetchYouTubeChannelInfoWorker,
    syncLiveScheduleWorker,
    syncLiveStateQueueWorker,
    syncTalentsInfoWorker,
    subscribeYouTubeChannelFeedWorker,
    updateSubscribesWorker,
    syncD1DataWorker,
    everyHourWorker,
    everyMinutesWorker,
    sendNotificationsWorker,
    takeDBSnapshotWorker,
    loadDBSnapshotWorker,
];

export async function startWorkers() {
    bullmqLog.info("Starting workers...");
    workers.forEach((worker) => worker.run());
    startEveryJob();
    bullmqLog.info("Worker started");
}

export async function shutdownWorkers() {
    bullmqLog.info("Stopping workers...");
    await Promise.all(workers.map((worker) => worker.close()));
    bullmqLog.info("Workers stopped");
}

async function startEveryJob() {
    // 1分ごとに実行
    await everyMinutesQueue.upsertJobScheduler("every-minutes-schedule", {
        pattern: "0 * * * * *",
    });

    // 1時間ごとに実行
    await everyHourQueue.upsertJobScheduler("every-hour-schedule", {
        pattern: "0 0 * * * *",
    });
}
