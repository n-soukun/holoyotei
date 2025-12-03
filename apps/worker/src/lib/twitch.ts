import * as twitch from "@holoyotei/twitch";
import { syncTwitchProgramsQueue } from "../queues/twitch/index.js";
import env from "../env.js";

export const twitchEventSub = new twitch.TwitchEventSub(env.TWITCH_EVENTSUB_SECRET);

twitchEventSub.on("streamOnline", (data) => {
    syncTwitchProgramsQueue.add("syncTwitchPrograms", {});
});

twitchEventSub.on("streamOffline", (data) => {
    syncTwitchProgramsQueue.add("syncTwitchPrograms", {});
});
