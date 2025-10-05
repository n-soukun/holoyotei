export interface YouTubeChannelFeedEntryData {
    videoId: string;
    channelId: string;
    title: string;
    url: string;
    author: {
        name: string;
        url: string;
    };
    published: string;
    updated: string;
    media: {
        title: string;
        description: string;
        content: {
            url: string;
            type: string;
            width: string;
            height: string;
        };
        thumbnail: {
            url: string;
            width: string;
            height: string;
        };
        community: {
            starRating: {
                count: string;
                average: string;
                min: string;
                max: string;
            };
            statistics: {
                views: string;
            };
        };
    };
}

export interface YouTubeChannelFeedData {
    channelId: string;
    title: string;
    entries: YouTubeChannelFeedEntryData[];
}

export interface YouTubeVideoFeedEntryData {
    videoId: string;
    channelId: string;
    title: string;
    url: string;
    author: {
        name: string;
        url: string;
    };
    published: string;
    updated: string;
}

export interface YouTubeVideoFeedData {
    title: string;
    updated: string;
    entries: YouTubeVideoFeedEntryData[];
}

export interface IYouTubeChannelFeedProvider {
    getChannelFeedXML(channelId: string): Promise<string>;
    getChannelFeedData(xml: string): Promise<YouTubeChannelFeedData>;
    parseForNotice(xml: string): Promise<YouTubeVideoFeedData>;
}
