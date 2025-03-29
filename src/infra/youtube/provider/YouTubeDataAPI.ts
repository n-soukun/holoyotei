import {
    IYouTubeDataAPIChannel,
    IYouTubeDataAPIVideo,
    YouTubeDataAPIChannelsListFilterOption,
    YouTubeDataAPIChannelsListOptionParams,
    YouTubeDataAPIChannelsListResult,
    YouTubeDataAPIVideosListFilterOption,
    YouTubeDataAPIVideosListOptionParams,
    YouTubeDataAPIVideosListResult,
} from "@/app/providers/YouTubeDataAPI";
import type { youtube_v3 } from "@googleapis/youtube";

class YouTubeDataAPIChannel implements IYouTubeDataAPIChannel {
    constructor(private client: youtube_v3.Youtube) {}

    async list(
        filter: YouTubeDataAPIChannelsListFilterOption,
        option?: YouTubeDataAPIChannelsListOptionParams
    ): Promise<YouTubeDataAPIChannelsListResult> {
        const response = await this.client.channels.list({
            part: ["snippet", "statistics", "id", "brandingSettings"],
            ...filter,
            ...option,
        });
        return (response.data.items ?? []) as unknown as YouTubeDataAPIChannelsListResult;
    }
}

class YouTubeDataAPIVideo implements IYouTubeDataAPIVideo {
    constructor(private client: youtube_v3.Youtube) {}

    async list(
        filter: YouTubeDataAPIVideosListFilterOption,
        option?: YouTubeDataAPIVideosListOptionParams
    ): Promise<YouTubeDataAPIVideosListResult> {
        const response = await this.client.videos.list({
            part: ["snippet", "statistics", "id", "liveStreamingDetails", "contentDetails"],
            ...filter,
            ...option,
        });
        return (response.data.items ?? []) as unknown as YouTubeDataAPIVideosListResult;
    }
}

export class YouTubeDataAPIProvider {
    public channels: YouTubeDataAPIChannel;
    public videos: YouTubeDataAPIVideo;
    constructor(private client: youtube_v3.Youtube) {
        this.channels = new YouTubeDataAPIChannel(client);
        this.videos = new YouTubeDataAPIVideo(client);
    }
}
