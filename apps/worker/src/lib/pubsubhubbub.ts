import { PubSubHubBub } from "@holoyotei/pubsubhubbub";
import { Logger, ILogObj } from "tslog";
import { XMLParser } from "fast-xml-parser";
import env, { IS_LOCAL_API_HOST } from "../env.js";
import { fetchYouTubeVideoInfoQueue } from "../queues/youtube/index.js";
import { deletePrograms } from "../services/program.js";

/** XML の要素が1つなら値そのもの、複数なら配列になるため、常に配列にする */
const toArray = <T>(value: T | T[] | undefined): T[] =>
    value === undefined ? [] : Array.isArray(value) ? value : [value];

const pubsubLog: Logger<ILogObj> = new Logger({
    name: "pubsubhubbub",
});

export const pubsubhubbub: PubSubHubBub | null = !IS_LOCAL_API_HOST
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
            if (!parsed?.feed) {
                throw new Error("Invalid feed");
            }

            // 動画が削除された通知（<at:deleted-entry ref="yt:video:動画ID">）。番組と通知トピックを削除する
            const deletedVideoIds = toArray<any>(parsed.feed["at:deleted-entry"])
                .map((entry) => String(entry?.["@_ref"] ?? ""))
                .filter((ref) => ref.startsWith("yt:video:"))
                .map((ref) => ref.slice("yt:video:".length));
            if (deletedVideoIds.length > 0) {
                const count = await deletePrograms({ platform: "YouTube", videoId: { in: deletedVideoIds } });
                pubsubLog.info("Deleted programs of deleted videos", { videoIds: deletedVideoIds, count });
            }

            // 動画が追加・更新された通知。動画情報を取得して保存する
            const videoIds = toArray<any>(parsed.feed.entry)
                .map((entry) => entry?.["yt:videoId"])
                .filter((videoId): videoId is string => typeof videoId === "string" && videoId !== "");
            if (videoIds.length > 0) {
                await fetchYouTubeVideoInfoQueue.add(`receive-feed-${Date.now()}`, { videoIdList: videoIds });
            }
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
