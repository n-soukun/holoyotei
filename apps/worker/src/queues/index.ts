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
    syncYouTubeChannelsQueue,
    syncYouTubeChannelsWorker,
    syncYouTubeProgramsQueue,
    syncYouTubeProgramsWorker,
} from "./youtube/index.js";
import {
    fetchTwitchUsersQueue,
    fetchTwitchUsersWorker,
    registerTwitchEventSubQueue,
    registerTwitchEventSubWorker,
    syncTwitchChannelsQueue,
    syncTwitchChannelsWorker,
    syncTwitchProgramsQueue,
    syncTwitchProgramsWorker,
} from "./twitch/index.js";
import {
    fetchTwiCasUserInfoQueue,
    fetchTwiCasUserInfoWorker,
    registerTwiCasWebHookQueue,
    registerTwiCasWebHookWorker,
    syncTwiCasChannelsQueue,
    syncTwiCasChannelsWorker,
    syncTwiCasProgramsQueue,
    syncTwiCasProgramsWorker,
} from "./twicas/index.js";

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
    syncYouTubeChannelsQueue,
    syncYouTubeProgramsQueue,

    // twitch
    fetchTwitchUsersQueue,
    registerTwitchEventSubQueue,
    syncTwitchChannelsQueue,
    syncTwitchProgramsQueue,

    // twicas
    fetchTwiCasUserInfoQueue,
    registerTwiCasWebHookQueue,
    syncTwiCasChannelsQueue,
    syncTwiCasProgramsQueue,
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
    syncYouTubeChannelsWorker,
    syncYouTubeProgramsWorker,

    // twitch
    fetchTwitchUsersWorker,
    registerTwitchEventSubWorker,
    syncTwitchChannelsWorker,
    syncTwitchProgramsWorker,

    // twicas
    fetchTwiCasUserInfoWorker,
    registerTwiCasWebHookWorker,
    syncTwiCasChannelsWorker,
    syncTwiCasProgramsWorker,
];
