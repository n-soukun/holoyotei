import * as twitch from "@holoyotei/twitch";
import { fetchTwitchStreamsQueue } from "../queues/fetchTwitchStreams.js";

export const twitchEventSub = new twitch.TwitchEventSub();

twitchEventSub.on("streamOnline", (data) => {
    fetchTwitchStreamsQueue.add("fetchTwitchStreams", {});
});

twitchEventSub.on("streamOffline", (data) => {
    fetchTwitchStreamsQueue.add("fetchTwitchStreams", {});
});
