import * as twitch from "@holoyotei/twitch";
import { syncTwitchProgramsQueue } from "../queues/twitch/index.js";

export const twitchEventSub = new twitch.TwitchEventSub();

twitchEventSub.on("streamOnline", (data) => {
    syncTwitchProgramsQueue.add("syncTwitchPrograms", {});
});

twitchEventSub.on("streamOffline", (data) => {
    syncTwitchProgramsQueue.add("syncTwitchPrograms", {});
});
