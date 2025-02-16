import { createYouTubeV3Client } from "@/infra/youtube";
import { YouTubeDataAPIProvider } from "@/infra/youtube/provider/YouTubeDataAPI";

export function createYouTubeDataAPIProvider() {
    const client = createYouTubeV3Client();
    return new YouTubeDataAPIProvider(client);
}
