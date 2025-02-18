import { env } from "@/env";
import { youtube, youtube_v3 } from "@googleapis/youtube";

export function createYouTubeV3Client(): youtube_v3.Youtube {
    return youtube({
        version: "v3",
        auth: env.YOUTUBE_API_KEY,
    });
}
