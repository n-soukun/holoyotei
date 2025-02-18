import { XMLParser } from "fast-xml-parser";
import { IYouTubeChannelFeed, YouTubeChannelFeedNoticeEntry } from "@/app/providers/YouTubeChannelFeed";

export class YouTubeChannelFeed implements IYouTubeChannelFeed {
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
        const notices: YouTubeChannelFeedNoticeEntry[] = entries.map((entry) => {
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
