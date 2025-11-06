import { Queue, Worker } from "bullmq";

import { deleteOldProgramsQueue, deleteOldProgramsWorker } from "./deleteOldPrograms.js";
import { everyHourQueue, everyHourWorker } from "./everyHour.js";
import { everyMinutesQueue, everyMinutesWorker } from "./everyMinutes.js";
import { fetchHololiveMembersQueue, fetchHololiveMembersWorker } from "./fetchHololiveMembers.js";
import { fetchYouTubeChannelFeedQueue, fetchYouTubeChannelFeedWorker } from "./fetchYouTubeChannelFeed.js";
import { fetchYouTubeChannelInfoQueue, fetchYouTubeChannelInfoWorker } from "./fetchYouTubeChannelInfo.js";
import { fetchYouTubeVideoInfoQueue, fetchYouTubeVideoInfoWorker } from "./fetchYouTubeVideoInfo.js";
import { sendNotificationsQueue, sendNotificationsWorker } from "./sendNotifications.js";
import { subscribeYouTubeChannelFeedQueue, subscribeYouTubeChannelFeedWorker } from "./subscribeYouTubeChannelFeed.js";
import { syncLiveScheduleQueue, syncLiveScheduleWorker } from "./syncLiveSchedule.js";
import { syncLiveStateQueue, syncLiveStateQueueWorker } from "./syncLiveState.js";
import { syncTalentsInfoQueue, syncTalentsInfoWorker } from "./syncTalentsInfo.js";
import { updateSubscribesQueue, updateSubscribesWorker } from "./updateSubscribes.js";

export const queues: Queue[] = [
    deleteOldProgramsQueue,
    fetchHololiveMembersQueue,
    fetchYouTubeChannelFeedQueue,
    fetchYouTubeChannelInfoQueue,
    fetchYouTubeVideoInfoQueue,
    subscribeYouTubeChannelFeedQueue,
    syncLiveScheduleQueue,
    syncLiveStateQueue,
    syncTalentsInfoQueue,
    updateSubscribesQueue,
    everyHourQueue,
    everyMinutesQueue,
    sendNotificationsQueue,
];

export const workers: Worker[] = [
    deleteOldProgramsWorker,
    fetchHololiveMembersWorker,
    fetchYouTubeChannelFeedWorker,
    fetchYouTubeVideoInfoWorker,
    fetchYouTubeChannelInfoWorker,
    syncLiveScheduleWorker,
    syncLiveStateQueueWorker,
    syncTalentsInfoWorker,
    subscribeYouTubeChannelFeedWorker,
    updateSubscribesWorker,
    everyHourWorker,
    everyMinutesWorker,
    sendNotificationsWorker,
];
