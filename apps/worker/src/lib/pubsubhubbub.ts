import { PubSubHubBub } from "@holoyotei/pubsubhubbub";
import { Logger, ILogObj } from "tslog";
import { XMLParser } from "fast-xml-parser";
import env from "../env.js";
import { fetchYouTubeVideoInfoQueue } from "../queues/fetchYouTubeVideoInfo.js";

const isLocal = ["localhost", "127.0.0.1"].includes(env.API_HOST!);

const pubsubLog: Logger<ILogObj> = new Logger({
    name: "pubsubhubbub",
});

export const pubsubhubbub: PubSubHubBub | null = !isLocal
    ? new PubSubHubBub({
          callbackUrl: "https://" + env.API_HOST + "/callback/pubsubhubbub",
          secret: env.PUBSUBHUBBUB_SECRET,
      })
    : null;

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

            const parser = new XMLParser({
                ignoreAttributes: false,
            });
            const parsed = parser.parse(feed);

            const title = parsed.feed.title;

            if (title !== "YouTube video feed") {
                throw new Error("Invalid feed title");
            }

            const entries: any[] = Array.isArray(parsed.feed.entry) ? parsed.feed.entry : [parsed.feed.entry];
            const notices = entries.map((entry) => {
                return {
                    videoId: entry["yt:videoId"],
                    channelId: entry["yt:channelId"],
                    title: entry.title,
                    url: entry.link["@_href"],
                    author: {
                        name: entry.author.name,
                        url: entry.author.uri,
                    },
                    published: entry.published,
                    updated: entry.updated,
                };
            });

            const feedData = {
                title: parsed.feed.title,
                updated: parsed.feed.updated,
                entries: notices,
            };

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
