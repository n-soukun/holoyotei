import { youtube } from "@googleapis/youtube";
import env from "../env.js";

export const youtubeClient = youtube({
    version: "v3",
    auth: env.YOUTUBE_API_KEY,
});
