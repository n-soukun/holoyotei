import { youtube } from "@googleapis/youtube";
import { env } from "~/config/env";

export const youtubeClient = youtube({
  version: "v3",
  auth: env.YOUTUBE_API_KEY,
});
