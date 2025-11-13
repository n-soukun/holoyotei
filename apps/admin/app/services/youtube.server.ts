import { youtubeClient } from "~/lib/youtube";

export async function fetchYTChannelFromURL(youtubeChannelUrl: string) {
  // IDか、@から始まるカスタムURLかを抽出する
  let channelId;
  let customUrl;
  const channelIdMatch = youtubeChannelUrl.match(/channels\/([a-zA-Z0-9_-]+)/);
  const customUrlMatch = youtubeChannelUrl.match(/@([a-zA-Z0-9_-]+)/);
  if (channelIdMatch) {
    channelId = channelIdMatch[1];
  } else if (customUrlMatch) {
    customUrl = customUrlMatch[1];
  }

  if (channelId) {
    const response = await youtubeClient.channels.list({
      part: ["snippet", "brandingSettings", "statistics", "id"],
      id: [channelId],
    });
    return response.data.items?.[0];
  } else {
    const response = await youtubeClient.channels.list({
      part: ["snippet", "brandingSettings", "statistics", "id"],
      forHandle: customUrl!,
    });
    return response.data.items?.[0];
  }
}
