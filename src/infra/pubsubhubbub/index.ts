import { env } from "@/env";
import { PubSubHubBub } from "./subscriber";
import { pubsubLog } from "./log";
import { YouTubeChannelFeed } from "../youtube/provider/YouTubeChannelFeed.ts";
import { fetchYouTubeVideoInfoQueue } from "../bullmq/queues/fetchYouTubeVideoInfo";

const isLocal = ["localhost", "127.0.0.1"].includes(env.API_HOST);

export const pubsubhubbub: PubSubHubBub | null = !isLocal
    ? new PubSubHubBub({
          callbackUrl: "https://" + env.API_HOST + "/callback/pubsubhubbub",
          secret: env.PUBSUBHUBBUB_SECRET,
      })
    : null;

async function init() {}

if (pubsubhubbub) {
    pubsubhubbub.on("feed", async (data) => {
        pubsubLog.info("Received feed", {
            topic: data.topic,
            hub: data.hub,
            callback: data.callback,
        });

        // いまのところYouTubeChannelFeedのみ対応
        try {
            const feed = data.feed.toString();
            const feedData = await new YouTubeChannelFeed().parseForNotice(feed);
            fetchYouTubeVideoInfoQueue.add(`receive-feed-${Date.now()}`, {
                videoIdList: [...feedData.entries.map((e) => e.videoId)],
            });
        } catch (error) {
            pubsubLog.error("Failed to parse feed", error);
        }
    });
    pubsubhubbub.on("subscribe", (data) => {
        pubsubLog.info("Subscribed", data);
    });
    pubsubhubbub.on("unsubscribe", (data) => {
        pubsubLog.info("Unsubscribed", data);
    });
    pubsubhubbub.on("denied", (data) => {
        pubsubLog.error("Denied", data);
    });
}
