export interface YouTubeChannelFeedNoticeEntry {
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

export interface YouTubeChannelFeedNotice {
    title: string;
    updated: string;
    entries: YouTubeChannelFeedNoticeEntry[];
}

export interface IYouTubeChannelFeed {
    parseForNotice(xml: string): Promise<YouTubeChannelFeedNotice>;
}
