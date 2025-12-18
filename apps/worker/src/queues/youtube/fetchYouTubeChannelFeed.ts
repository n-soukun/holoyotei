import { Queue, QueueEvents, Worker } from "bullmq";
import { XMLParser } from "fast-xml-parser";
import { connection } from "../../lib/ioredis.js";

export interface fetchYouTubeChannelFeedJobData {
    channelId: string;
}

export interface fetchYouTubeChannelFeedJobResult {
    channelId: string;
    videoIds: string[];
}

export const fetchYouTubeChannelFeedQueue = new Queue<fetchYouTubeChannelFeedJobData, fetchYouTubeChannelFeedJobResult>(
    "fetchYouTubeChannelFeed",
    {
        connection,
        defaultJobOptions: {
            removeOnComplete: {
                age: 60 * 60, // 1時間保持,
                count: 100, // 最大100件保持
            },
            removeOnFail: {
                age: 60 * 60 * 24, // 24時間保持
            },
        },
    }
);

fetchYouTubeChannelFeedQueue.setMaxListeners(100);

export const fetchYouTubeChannelFeedQueueEvents = new QueueEvents("fetchYouTubeChannelFeed", {
    connection,
});

export const fetchYouTubeChannelFeedWorker = new Worker<
    fetchYouTubeChannelFeedJobData,
    fetchYouTubeChannelFeedJobResult
>(
    "fetchYouTubeChannelFeed",
    async (job) => {
        try {
            const targetChannelId = job.data.channelId;

            // YouTubeチャンネルのXMLフィードを取得
            const url = `https://www.youtube.com/feeds/videos.xml?channel_id=${targetChannelId}`;
            const response = await fetch(url, {
                headers: {
                    "User-Agent": "HoloyoteiBot/1.0 (+https://holoyotei.net/)",
                },
            });
            if (!response.ok) {
                throw new Error(`Failed to fetch ${url}`);
            }
            const body = await response.text();

            // XMLをパースして動画IDを抽出
            const parser = new XMLParser({
                ignoreAttributes: false,
            });
            const parsed = parser.parse(body);
            if (parsed.feed.entry === undefined || Array.isArray(parsed.feed.entry) === false) {
                // feeed.entry存在しないまたは配列ではない場合
                return {
                    channelId: targetChannelId,
                    videoIds: [],
                };
            }
            // 最新の5件の動画IDを取得
            const videoIds = parsed.feed.entry.slice(0, 5).map((entry: any) => entry["yt:videoId"]);

            // 5件目以降に予約配信がある場合は取得
            // おそらく5件目以降に予約配信があることは稀だが、一応対応
            // 予約配信はview数が0であることを利用
            const scheduledLiveEntries = parsed.feed.entry.filter(
                (entry: any) => entry["media:group"]["media:community"]["media:statistics"]["@_views"] === "0"
            );
            videoIds.push(...scheduledLiveEntries.map((e: any) => e["yt:videoId"]));

            return {
                channelId: targetChannelId,
                videoIds,
            };
        } catch (error) {
            job.log(`[ERROR] ${error}`);
            return {
                channelId: job.data.channelId,
                videoIds: [],
            };
        }
    },
    {
        connection,
        autorun: false,
    }
);
