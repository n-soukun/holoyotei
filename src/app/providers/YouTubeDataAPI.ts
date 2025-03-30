export type YouTubeDataAPIChannelsListFilterOption = { id: string[] } | { forHandle: string } | { forUsername: string };
export type YouTubeDataAPIChannelsListOptionParams = {
    hl?: string;
    maxResults?: number;
    pageToken?: string;
};
export type YouTubeDataAPIChannelsListResultItem = {
    kind: "youtube#channel";
    etag: string;
    id: string;
    snippet: {
        title: string;
        description: string;
        customUrl: string;
        publishedAt: string;
        thumbnails: {
            default: { url: string; width: number; height: number };
            medium: { url: string; width: number; height: number };
            high: { url: string; width: number; height: number };
        };
        defaultLanguage: string;
        localized: { title: string; description: string };
        country: string;
    };
    statistics: {
        viewCount: number;
        subscriberCount: number;
        hiddenSubscriberCount: boolean;
        videoCount: number;
    };
    brandingSettings: {
        channel: {
            title: string;
            description: string;
            keywords: string;
            defaultLanguage: string;
            country: string;
        };
        image: {
            bannerExternalUrl: string;
        };
    };
};

export type YouTubeDataAPIChannelsListResult = Array<YouTubeDataAPIChannelsListResultItem>;

export interface IYouTubeDataAPIChannel {
    list(
        filter: YouTubeDataAPIChannelsListFilterOption,
        option?: YouTubeDataAPIChannelsListOptionParams
    ): Promise<YouTubeDataAPIChannelsListResult>;
}

export type YouTubeDataAPIVideosListFilterOption = { id: string[] } | { chart: "mostPopular" };
export type YouTubeDataAPIVideosListOptionParams = {
    hl?: string;
    maxHeight?: number;
    maxResults?: number;
    maxWidth?: number;
    pageToken?: string;
    regionCode?: string;
    videoCategoryId?: string;
};
export type YouTubeDataAPIVideosListResultItem = {
    kind: "youtube#video";
    etag: string;
    id: string;
    snippet: {
        publishedAt: string;
        channelId: string;
        title: string;
        description: string;
        thumbnails: {
            default: { url: string; width: number; height: number };
            medium: { url: string; width: number; height: number };
            high: { url: string; width: number; height: number };
            "standard-high": { url: string; width: number; height: number };
            maxres: { url: string; width: number; height: number };
        };
        channelTitle: string;
        tags: string[];
        categoryId: string;
        liveBroadcastContent: "none" | "upcoming" | "live";
        defaultLanguage: string;
        localized: { title: string; description: string };
        defaultAudioLanguage: string;
    };
    contentDetails: {
        duration: string; // ISO 8601
        dimension: string;
        definition: "sd" | "hd";
        caption: "true" | "false";
        licensedContent: boolean;
    };
    statistics: {
        viewCount: number;
        likeCount: number;
        commentCount: number;
    };
    liveStreamingDetails: {
        actualStartTime: string;
        actualEndTime: string;
        scheduledStartTime: string;
        scheduledEndTime: string;
        concurrentViewers: number;
        activeLiveChatId: string;
    };
};

export type YouTubeDataAPIVideosListResult = Array<YouTubeDataAPIVideosListResultItem>;

export interface IYouTubeDataAPIVideo {
    list(
        filter: YouTubeDataAPIVideosListFilterOption,
        option?: YouTubeDataAPIVideosListOptionParams
    ): Promise<YouTubeDataAPIVideosListResult>;
}

export interface IYouTubeDataAPIProvider {
    channels: IYouTubeDataAPIChannel;
    videos: IYouTubeDataAPIVideo;
}
