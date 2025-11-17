import { Queue, Worker } from "bullmq";

import { deleteOldProgramsQueue, deleteOldProgramsWorker } from "./deleteOldPrograms.js";
import { fetchHololiveMembersQueue, fetchHololiveMembersWorker } from "./fetchHololiveMembers.js";
import { sendNotificationsQueue, sendNotificationsWorker } from "./sendNotifications.js";
import { syncTalentsInfoQueue, syncTalentsInfoWorker } from "./syncTalentsInfo.js";
import {
    fetchYouTubeChannelFeedQueue,
    fetchYouTubeChannelFeedWorker,
    fetchYouTubeChannelInfoQueue,
    fetchYouTubeChannelInfoWorker,
    fetchYouTubeLiveScheduleQueue,
    fetchYouTubeLiveScheduleWorker,
    fetchYouTubeVideoInfoQueue,
    fetchYouTubeVideoInfoWorker,
    registerYouTubePubSubQueue,
    registerYouTubePubSubWorker,
    subscribeYouTubeChannelFeedQueue,
    subscribeYouTubeChannelFeedWorker,
    syncYouTubeProgramsQueue,
    syncYouTubeProgramsWorker,
} from "./youtube/index.js";
import {
    syncTwiCasProgramsQueue,
    syncTwiCasProgramsWorker,
    registerTwiCasWebHookQueue,
    registerTwiCasWebHookWorker,
} from "./twicas/index.js";
import {
    registerTwitchEventSubQueue,
    registerTwitchEventSubWorker,
    syncTwitchProgramsQueue,
    syncTwitchProgramsWorker,
} from "./twitch/index.js";

export const queues: Queue[] = [
    deleteOldProgramsQueue,
    fetchHololiveMembersQueue,
    syncTalentsInfoQueue,
    sendNotificationsQueue,

    // youtube
    fetchYouTubeChannelFeedQueue,
    fetchYouTubeChannelInfoQueue,
    fetchYouTubeLiveScheduleQueue,
    fetchYouTubeVideoInfoQueue,
    registerYouTubePubSubQueue,
    subscribeYouTubeChannelFeedQueue,
    syncYouTubeProgramsQueue,

    // twitch
    registerTwitchEventSubQueue,
    syncTwitchProgramsQueue,

    // twicas
    syncTwiCasProgramsQueue,
    registerTwiCasWebHookQueue,
];

export const workers: Worker[] = [
    deleteOldProgramsWorker,
    fetchHololiveMembersWorker,
    syncTalentsInfoWorker,
    sendNotificationsWorker,

    // youtube
    fetchYouTubeChannelFeedWorker,
    fetchYouTubeChannelInfoWorker,
    fetchYouTubeLiveScheduleWorker,
    fetchYouTubeVideoInfoWorker,
    registerYouTubePubSubWorker,
    subscribeYouTubeChannelFeedWorker,
    syncYouTubeProgramsWorker,

    // twitch
    registerTwitchEventSubWorker,
    syncTwitchProgramsWorker,

    // twicas
    syncTwiCasProgramsWorker,
    registerTwiCasWebHookWorker,
];
