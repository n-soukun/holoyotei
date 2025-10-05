import { AbstractWorker, JobLogger } from "../base/worker";
import { IYouTubeChannelFeedProvider } from "../providers/YouTubeChannelFeed";

export interface fetchYouTubeChannelFeedWorkerData {
    channelId: string;
}

export interface fetchYouTubeChannelFeedWorkerResult {
    channelId: string;
    videoIds: string[];
}

export class FetchYouTubeChannelFeedWorker extends AbstractWorker<
    fetchYouTubeChannelFeedWorkerData,
    fetchYouTubeChannelFeedWorkerResult
> {
    name = "FetchYouTubeChannelFeedWorker";
    defaultJobOptions = {
        removeOnComplete: {
            age: 60 * 60, // 1時間保持,
            count: 100, // 最大100件保持
        },
        removeOnFail: {
            age: 60 * 60 * 24, // 24時間保持
        },
    };
    youtubeChannelFeedProvider: IYouTubeChannelFeedProvider;

    constructor(youtubeChannelFeedProvider: IYouTubeChannelFeedProvider) {
        super();
        this.youtubeChannelFeedProvider = youtubeChannelFeedProvider;
    }

    async processJob(
        jobData: fetchYouTubeChannelFeedWorkerData,
        logger?: JobLogger
    ): Promise<fetchYouTubeChannelFeedWorkerResult> {
        if (logger) {
            logger(`Processing job for channelId: ${jobData.channelId}`);
        }

        const xml = await this.youtubeChannelFeedProvider.getChannelFeedXML(jobData.channelId);
        const feedData = await this.youtubeChannelFeedProvider.getChannelFeedData(xml);
        const entiries = feedData.entries.slice(0, 5); // 最新の5件だけ取得
        const videoIds = entiries.map((entry: any) => entry["yt:videoId"]);

        // 5件目以降に予約配信がある場合は取得
        const scheduledLiveEntries = feedData.entries.filter(
            (entry: any) => entry["media:group"]["media:community"]["media:statistics"]["@_views"] === "0"
        );
        videoIds.push(...scheduledLiveEntries.map((e: any) => e["yt:videoId"]));

        return {
            channelId: feedData.channelId,
            videoIds,
        };
    }
}
