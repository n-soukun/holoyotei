import { prisma } from "~/lib/prisma";
import { fetchYTChannelFromURL } from "./youtube.server";
import * as twitch from "@holoyotei/twitch";
import { twicasClient } from "~/lib/twicas";

export function findChannelByTalentId(talentId: number) {
  return prisma.youTubeChannel.findMany({
    where: { talentId },
  });
}

export function createChannelFromURL(talentId: number, url: string) {
  // URLからYouTubeかTwitchかを判別
  let platform: "YouTube" | "Twitch" | "TwitCasting";
  if (url.includes("youtube.com") || url.includes("youtu.be")) {
    platform = "YouTube";
  } else if (url.includes("twitch.tv")) {
    platform = "Twitch";
  } else if (url.includes("twitcasting.tv")) {
    platform = "TwitCasting";
  } else {
    throw new Error("Unsupported platform");
  }

  if (platform === "YouTube") {
    return createYouTubeChannel(talentId, url);
  } else if (platform === "Twitch") {
    return createTwitchChannel(talentId, url);
  } else {
    return createTwitCastingChannel(talentId, url);
  }
}

async function createYouTubeChannel(talentId: number, url: string) {
  const youtubeChannelInfo = await fetchYTChannelFromURL(url);

  if (!youtubeChannelInfo) {
    throw new Error("YouTubeチャンネルが見つかりませんでした。");
  }

  return prisma.youTubeChannel.create({
    data: {
      talentId,
      platform: "YouTube",
      channelId: youtubeChannelInfo.id!,
      customUrl: youtubeChannelInfo.snippet?.customUrl || "",
      title: youtubeChannelInfo.snippet?.title || "",
      icon: youtubeChannelInfo.snippet?.thumbnails?.default?.url || "",
      bannerExternalUrl:
        youtubeChannelInfo.brandingSettings?.image?.bannerExternalUrl || "",
      url: `https://www.youtube.com/channel/${youtubeChannelInfo.id}`,
      subscriberCount: parseInt(
        youtubeChannelInfo.statistics?.subscriberCount || "0",
        10
      ),
      callbackUrl: "",
    },
  });
}

async function createTwitchChannel(talentId: number, url: string) {
  // TwitchのURLからlogin名を抽出
  const match = url.match(/twitch\.tv\/([a-zA-Z0-9_]+)/);
  if (!match) {
    throw new Error("Invalid Twitch URL");
  }
  const loginName = match[1];

  const twitchUser = await twitch.getUsers({
    login: [loginName],
  });

  if (twitchUser.data.length === 0) {
    throw new Error("Twitchユーザーが見つかりませんでした。");
  }

  const userInfo = twitchUser.data[0]!;

  return prisma.youTubeChannel.create({
    data: {
      talentId,
      platform: "Twitch",
      channelId: userInfo.id,
      customUrl: userInfo.login,
      title: userInfo.display_name,
      icon: userInfo.profile_image_url,
      url: `https://www.twitch.tv/${userInfo.login}`,
      subscriberCount: 0,
      callbackUrl: "",
    },
  });
}

async function createTwitCastingChannel(talentId: number, url: string) {
  const screen_name = url.split("twitcasting.tv/")[1].split("/")[0];

  let userInfo;
  try {
    userInfo = await twicasClient.getUserInfo(screen_name);
  } catch (error) {
    throw new Error("TwitCastingユーザーが見つかりませんでした。");
  }

  return prisma.youTubeChannel.create({
    data: {
      talentId,
      platform: "TwitCasting",
      channelId: userInfo.data.user.id,
      customUrl: userInfo.data.user.screen_id,
      title: userInfo.data.user.name,
      icon: userInfo.data.user.image,
      url: `https://twitcasting.tv/${userInfo.data.user.screen_id}`,
      subscriberCount: userInfo.data.supporter_count,
      callbackUrl: "",
    },
  });
}

export function findChannelById(channelId: number) {
  return prisma.youTubeChannel.findUnique({
    where: { id: channelId },
  });
}

export function deleteChannel(channelId: number) {
  return prisma.youTubeChannel.delete({
    where: { id: channelId },
  });
}
