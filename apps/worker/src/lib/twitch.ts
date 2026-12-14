import * as twitch from "@holoyotei/twitch";
import { Logger, type ILogObj } from "tslog";
import { syncTwitchProgramsQueue } from "../queues/twitch/index.js";
import env from "../env.js";

export const twitchEventSub = new twitch.TwitchEventSub(env.TWITCH_EVENTSUB_SECRET);

const log: Logger<ILogObj> = new Logger({ name: "twitch" });

/** 配信の開始・終了を受けたら、Twitch の番組を同期する */
async function queueSyncTwitchPrograms() {
    try {
        await syncTwitchProgramsQueue.add("syncTwitchPrograms", {});
    } catch (error) {
        log.error("Failed to queue syncTwitchPrograms:", error);
    }
}

twitchEventSub.on("streamOnline", queueSyncTwitchPrograms);
twitchEventSub.on("streamOffline", queueSyncTwitchPrograms);
