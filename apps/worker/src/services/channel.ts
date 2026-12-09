import type { youtube_v3 } from "@googleapis/youtube";
import type { Prisma, YouTubeChannel } from "@holoyotei/db";
import { isKnownError } from "@holoyotei/db";
import * as twitch from "@holoyotei/twitch";
import { prisma } from "../lib/prisma.js";
import { twicasClient } from "../lib/twicas.js";
import { youtubeClient } from "../lib/youtube.js";

/** チャンネルを登録できる配信プラットフォーム（YouTubeChannel.platform の値） */
export type ChannelPlatform = "YouTube" | "Twitch" | "TwitCasting";

/** YouTubeChannel に保存するチャンネル情報（タレントの紐付けは含まない） */
export type ChannelData = Pick<
    Prisma.YouTubeChannelUncheckedCreateInput,
    "platform" | "channelId" | "customUrl" | "title" | "icon" | "bannerExternalUrl" | "url" | "subscriberCount" | "callbackUrl"
>;

//==================== URL の解析と外部APIからの取得 ====================//

function parseUrl(value: string): URL | null {
    try {
        return new URL(value);
    } catch {
        return null;
    }
}

const hostIs = (url: URL, domain: string) => url.hostname === domain || url.hostname.endsWith(`.${domain}`);

/** URL の配信プラットフォームを判定する。対応していなければ null */
export function detectPlatform(url: URL): ChannelPlatform | null {
    if (hostIs(url, "youtube.com") || hostIs(url, "youtu.be")) return "YouTube";
    if (hostIs(url, "twitch.tv")) return "Twitch";
    if (hostIs(url, "twitcasting.tv")) return "TwitCasting";
    return null;
}

/** パスの最初の部分（https://twitch.tv/{name}/... の {name}） */
const firstPathSegment = (url: URL) => url.pathname.split("/").filter(Boolean)[0] ?? null;

/**
 * YouTube チャンネルの URL（/channel/{id} または /@{handle}）からチャンネル情報を取得する。
 * URL の形式が違う、またはチャンネルが見つからなければ null。
 */
export async function fetchYouTubeChannel(channelUrl: string): Promise<youtube_v3.Schema$Channel | null> {
    const url = parseUrl(channelUrl);
    if (!url || detectPlatform(url) !== "YouTube") return null;

    const part = ["snippet", "brandingSettings", "statistics", "id"];
    const channelId = /^\/channel\/([a-zA-Z0-9_-]+)/.exec(url.pathname)?.[1];
    const handle = /^\/@([^/]+)/.exec(decodeURIComponent(url.pathname))?.[1];

    let response;
    if (channelId) {
        response = await youtubeClient.channels.list({ part, id: [channelId] });
    } else if (handle) {
        response = await youtubeClient.channels.list({ part, forHandle: handle });
    } else {
        return null;
    }
    const channel = response.data.items?.[0];
    return channel?.id ? channel : null;
}

/** YouTube Data API のチャンネル情報を保存用の形にする */
export function toYouTubeChannelData(channel: youtube_v3.Schema$Channel): ChannelData {
    return {
        platform: "YouTube",
        channelId: channel.id!,
        customUrl: channel.snippet?.customUrl ?? "",
        title: channel.snippet?.title ?? "",
        icon: channel.snippet?.thumbnails?.default?.url ?? "",
        bannerExternalUrl: channel.brandingSettings?.image?.bannerExternalUrl ?? "",
        url: `https://www.youtube.com/channel/${channel.id}`,
        subscriberCount: parseInt(channel.statistics?.subscriberCount ?? "0", 10),
        callbackUrl: "",
    };
}

async function fetchTwitchChannelData(url: URL): Promise<ChannelData | null> {
    const login = firstPathSegment(url);
    if (!login || !/^[a-zA-Z0-9_]+$/.test(login)) return null;

    const users = await twitch.getUsers({ login: [login] });
    const user = users.data[0];
    if (!user) return null;
    return {
        platform: "Twitch",
        channelId: user.id,
        customUrl: user.login,
        title: user.display_name,
        icon: user.profile_image_url,
        url: `https://www.twitch.tv/${user.login}`,
        subscriberCount: 0,
        callbackUrl: "",
    };
}

async function fetchTwitCastingChannelData(url: URL): Promise<ChannelData | null> {
    const screenId = firstPathSegment(url);
    if (!screenId) return null;

    let info;
    try {
        info = await twicasClient.getUserInfo(screenId);
    } catch {
        // ユーザーが存在しない場合も例外になる
        return null;
    }
    const user = info.data.user;
    return {
        platform: "TwitCasting",
        channelId: user.id,
        customUrl: user.screen_id,
        title: user.name,
        icon: user.image,
        url: `https://twitcasting.tv/${user.screen_id}`,
        subscriberCount: info.data.supporter_count,
        callbackUrl: "",
    };
}

//==================== 管理画面 ====================//

/** タレントのチャンネル一覧を取得する */
export async function listChannelsByTalent(talentId: number): Promise<YouTubeChannel[]> {
    return prisma.youTubeChannel.findMany({ where: { talentId }, orderBy: { id: "asc" } });
}

/** タレントのチャンネルを取得する。別のタレントのチャンネルなら null */
export async function getChannel(talentId: number, channelId: number): Promise<YouTubeChannel | null> {
    return prisma.youTubeChannel.findFirst({ where: { id: channelId, talentId } });
}

export type CreateChannelResult =
    | { ok: true; channel: YouTubeChannel }
    | {
          ok: false;
          reason: "talent_not_found" | "unsupported_url" | "channel_not_found" | "already_registered";
      };

/**
 * URL からチャンネルを取得して、タレントのチャンネルとして登録する。
 * すでにタレント未設定のチャンネルとして登録済みなら、情報を更新してタレントに紐付ける。
 * 別のタレントのチャンネルとして登録済みなら `already_registered`。
 */
export async function createChannelFromUrl(talentId: number, channelUrl: string): Promise<CreateChannelResult> {
    const talent = await prisma.talent.findUnique({ where: { id: talentId }, select: { id: true } });
    if (!talent) return { ok: false, reason: "talent_not_found" };

    const url = parseUrl(channelUrl);
    const platform = url ? detectPlatform(url) : null;
    if (!url || !platform) return { ok: false, reason: "unsupported_url" };

    let data: ChannelData | null;
    if (platform === "YouTube") {
        const channel = await fetchYouTubeChannel(channelUrl);
        data = channel ? toYouTubeChannelData(channel) : null;
    } else if (platform === "Twitch") {
        data = await fetchTwitchChannelData(url);
    } else {
        data = await fetchTwitCastingChannelData(url);
    }
    if (!data) return { ok: false, reason: "channel_not_found" };

    const where = { platform_channelId: { platform, channelId: data.channelId } };
    const existing = await prisma.youTubeChannel.findUnique({ where, select: { talentId: true } });
    if (existing?.talentId != null && existing.talentId !== talentId) {
        return { ok: false, reason: "already_registered" };
    }

    try {
        const channel = await prisma.youTubeChannel.upsert({
            where,
            create: { ...data, talentId },
            update: { ...data, talentId },
        });
        return { ok: true, channel };
    } catch (error) {
        // customUrl が別のチャンネルと重複している
        if (isKnownError(error) === "P2002") return { ok: false, reason: "already_registered" };
        throw error;
    }
}

/** タレントのチャンネルを削除する。存在しない（別のタレントのチャンネルを含む）なら false */
export async function deleteChannel(talentId: number, channelId: number): Promise<boolean> {
    const { count } = await prisma.youTubeChannel.deleteMany({ where: { id: channelId, talentId } });
    return count > 0;
}
