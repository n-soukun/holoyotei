import { XMLParser } from "fast-xml-parser";
import {
    IYouTubeChannelFeed,
    YouTubeChannelFeedData,
    YouTubeVideoFeedEntryData,
} from "@/app/providers/YouTubeChannelFeed";

export class YouTubeChannelFeed implements IYouTubeChannelFeed {
    async getChannelFeedData(channelId: string): Promise<YouTubeChannelFeedData> {
        // Fetch YouTube Channel XML Feed
        const url = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Failed to fetch ${url}`);
        }
        const body = await response.text();

        // Parse XML
        const parser = new XMLParser({
            ignoreAttributes: false,
        });
        const parsed = parser.parse(body);

        const title = parsed.feed.title;
        const feedChannelId = parsed.feed["yt:channelId"];
        const rawEntries: any[] = Array.isArray(parsed.feed.entry) ? parsed.feed.entry : [parsed.feed.entry];
        const entries = rawEntries.map((entry) => {
            const mediaGroup = entry["media:group"];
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
                media: {
                    title: mediaGroup["media:title"],
                    description: mediaGroup["media:description"],
                    content: {
                        url: mediaGroup["media:content"]["@_url"],
                        type: mediaGroup["media:content"]["@_type"],
                        width: mediaGroup["media:content"]["@_width"],
                        height: mediaGroup["media:content"]["@_height"],
                    },
                    thumbnail: {
                        url: mediaGroup["media:thumbnail"]["@_url"],
                        width: mediaGroup["media:thumbnail"]["@_width"],
                        height: mediaGroup["media:thumbnail"]["@_height"],
                    },
                    community: {
                        starRating: {
                            count: mediaGroup["media:community"]["media:starRating"]["@_count"],
                            average: mediaGroup["media:community"]["media:starRating"]["@_average"],
                            min: mediaGroup["media:community"]["media:starRating"]["@_min"],
                            max: mediaGroup["media:community"]["media:starRating"]["@_max"],
                        },
                        statistics: {
                            views: mediaGroup["media:community"]["media:statistics"]["@_views"],
                        },
                    },
                },
            };
        });

        return {
            channelId: feedChannelId,
            title,
            entries,
        };
    }
    async parseForNotice(xml: string) {
        const parser = new XMLParser({
            ignoreAttributes: false,
        });
        const parsed = parser.parse(xml);

        const title = parsed.feed.title;

        if (title !== "YouTube video feed") {
            throw new Error("Invalid feed title");
        }

        const entries: any[] = Array.isArray(parsed.feed.entry) ? parsed.feed.entry : [parsed.feed.entry];
        const notices: YouTubeVideoFeedEntryData[] = entries.map((entry) => {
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

        return {
            title: parsed.feed.title,
            updated: parsed.feed.updated,
            entries: notices,
        };
    }
}
