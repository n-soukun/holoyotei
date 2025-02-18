import { bullmqLog } from "./log";
import { fetchHololiveMembersWorker } from "./queues/fetchHololiveMembers";
import { fetchYouTubeChannelFeedWorker } from "./queues/fetchYouTubeChannelFeed";
import { fetchYouTubeChannelInfoWorker } from "./queues/fetchYouTubeChannelInfo";
import { fetchYouTubeVideoInfoWorker } from "./queues/fetchYouTubeVideoInfo";
import { subscribeYouTubeChannelFeedWorker } from "./queues/subscribeYouTubeChannelFeed";
import { syncLiveScheduleQueue, syncLiveScheduleWorker } from "./queues/syncLiveSchedule";
import { syncLiveStateQueue, syncLiveStateQueueWorker } from "./queues/syncLiveState";
import { syncTalentsInfoQueue, syncTalentsInfoWorker } from "./queues/syncTalentsInfo";
import { updateSubscribesWorker } from "./queues/updateSubscribes";

export async function startWorker() {
    fetchHololiveMembersWorker.run();
    fetchYouTubeChannelFeedWorker.run();
    fetchYouTubeVideoInfoWorker.run();
    fetchYouTubeChannelInfoWorker.run();
    syncLiveScheduleWorker.run();
    syncLiveStateQueueWorker.run();
    syncTalentsInfoWorker.run();
    subscribeYouTubeChannelFeedWorker.run();
    updateSubscribesWorker.run();

    startEveryJob();

    bullmqLog.info("Worker started");
}

async function startEveryJob() {
    // ライブ配信の状態取得（1分ごとに実行）
    await syncLiveStateQueue.upsertJobScheduler("sync-live-state-every-min", {
        pattern: "0 * * * * *",
    });

    // ライブ配信スケジュールの更新（1時間ごとに実行）
    await syncLiveScheduleQueue.upsertJobScheduler("sync-live-schedule-every-hour", {
        pattern: "0 0 * * * *",
    });

    // YouTubeチャンネル情報の取得（1時間ごとに実行）
    await syncTalentsInfoQueue.upsertJobScheduler("sync-talents-info-every-hour", {
        pattern: "0 10 * * * *",
    });
}
