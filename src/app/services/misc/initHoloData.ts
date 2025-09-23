import { wait } from "@/util";

import { Talent } from "@/core/entities/Talent";
import { TalentGroup } from "@/core/entities/TalentGroup";
import { YouTubeChannel } from "@/core/entities/YouTubeChannel";

import { GroupData, IHoloProWebProvider, TalentInfoContentData } from "@/app/providers/HoloProWeb";
import { IYouTubeDataAPIProvider, YouTubeDataAPIChannelsListResultItem } from "@/app/providers/YouTubeDataAPI";
import { ITalentsRepository } from "@/app/repositories/ITalentsRepository";
import { ITalentGroupsRepository } from "@/app/repositories/ITalentGroupsRepository";
import { IYTChannelsRepository } from "@/app/repositories/IYTChannelsRepository";

import { createTalent } from "../talent/createTalent";
import { createTalentGroup } from "../talentGroup/createTalentGroup";
import { createYTChannel } from "../ytChannel/createYTChannel";
import { syncTalentsInfo } from "../talent/syncTalentsInfo";

const HOLOLIVE_PAGE_WAIT = 1000;
const YOUTUBE_API_WAIT = 100;

export type initHoloDataLoger = (message: string) => void;

export interface AdditionalInputDataTalent {
    groups: string[];
    channelId: string;
    talent: Talent<"unsaved">;
}

export interface AdditionalInputData {
    talents: AdditionalInputDataTalent[];
}

export async function initHoloData(
    holoProWeb: IHoloProWebProvider,
    youtube: IYouTubeDataAPIProvider,
    talentRepo: ITalentsRepository,
    talentGroupRepo: ITalentGroupsRepository,
    ytChannelsRepo: IYTChannelsRepository,
    log?: initHoloDataLoger,
    data?: AdditionalInputData
): Promise<void> {
    log = log ?? console.log;

    log("[INFO] データの初期化を開始します。");
    // 1.タレントとグループの一覧を取得
    let talents;
    let groups;
    try {
        const { talents: _talents, groups: _groups } = await holoProWeb.fetchTalents();
        log("[INFO] タレントとグループの一覧を取得しました。");

        // フワモコをまとめるため、モココを除外
        talents = _talents.filter((talent) => !talent.name_jp.startsWith("モココ"));

        // グループ名とユニット名のみを取得
        groups = _groups.filter((group) => !["ALL", "事務所スタッフ", "卒業生"].includes(group.name));
        await wait(HOLOLIVE_PAGE_WAIT);
    } catch (error) {
        log("[ERROR] タレントとグループの一覧を取得できませんでした。");
        throw error;
    }

    //　2.タレントが所属するグループを取得
    const groupsOfTalent: Map<string, GroupData[]> = new Map();
    try {
        log("[INFO] タレントが所属するグループを取得します。");
        for (let i = 0; i < groups.length; i++) {
            const group = groups[i];
            log(`[INFO] ${group.name} (${i + 1}/${groups.length})`);
            const { talents } = await holoProWeb.fetchTalents(group.url);
            talents.forEach((talent) => {
                if (groupsOfTalent.has(talent.name_jp)) {
                    groupsOfTalent.get(talent.name_jp)!.push(group);
                } else {
                    groupsOfTalent.set(talent.name_jp, [group]);
                }
            });
            await wait(HOLOLIVE_PAGE_WAIT);
        }
        log("[INFO] タレントが所属するグループを取得しました。");

        // グループに所属していないタレントを削除
        talents = talents.filter((talent) => groupsOfTalent.get(talent.name_jp)?.length);
        log("[INFO] グループに所属していないタレントを削除しました。");
    } catch (error) {
        log("[ERROR] タレントが所属するグループを取得できませんでした。");
        throw error;
    }

    // 3.各タレントの詳細情報を取得
    const talentDetails: Map<string, TalentInfoContentData> = new Map();
    try {
        log("[INFO] タレントの詳細情報を取得します。");
        for (let i = 0; i < talents.length; i++) {
            const talent = talents[i];
            log(`[INFO] ${talent.name_jp} (${i + 1}/${talents.length})`);
            const detail = await holoProWeb.fetchTalentInfo(talent.url);

            talentDetails.set(talent.name_jp, detail);
            await wait(HOLOLIVE_PAGE_WAIT);
        }
    } catch (error) {
        log("[ERROR] タレントの詳細情報を取得できませんでした。");
        throw error;
    }

    // 4.グループデータを作成&保存
    let savedGroups: TalentGroup<"saved">[];
    try {
        const groupEntities = groups.map(
            (group) =>
                new TalentGroup({
                    name: group.name,
                    icon: "",
                })
        );
        savedGroups = [];
        // グループの順番を保持するためfor文を使用
        for (const group of groupEntities) {
            const saved = await createTalentGroup(group, talentGroupRepo);
            savedGroups.push(saved);
        }
        log("[INFO] グループデータを作成しました。");
    } catch (error) {
        log("[ERROR] グループデータを作成できませんでした。");
        throw error;
    }

    // 5.YouTubeチャンネルの情報を取得
    const channelsOfTalent: Map<string, YouTubeDataAPIChannelsListResultItem> = new Map();
    try {
        log("[INFO] YouTubeチャンネルの情報を取得します。");
        // チャンネルIDとカスタムIDを取得
        const talentsChannelList = talents.map((talent) => {
            const detail = talentDetails.get(talent.name_jp);
            const url = detail?.links.find((link) => link.name === "YouTube")?.url ?? "";
            const channelId = url.match(/channel\/(@?[a-zA-Z0-9_-]+)/)?.[1];
            const customUrl = url.match(/(@[a-zA-Z0-9_-]+)/)?.[1];
            return {
                name: talent.name_jp,
                channelId: channelId ?? "",
                customUrl: customUrl ? customUrl.toLowerCase() : "",
            };
        });

        // 追加データ（グループチャンネル）
        if (data?.talents) {
            talentsChannelList.push(
                ...data.talents.map((t) => ({
                    name: t.talent.nameJp,
                    channelId: t.channelId,
                    customUrl: "",
                }))
            );
        }

        // チャンネルIDで情報を取得
        const talentsWithChannelId = talentsChannelList.filter((talent) => talent.channelId);
        const talentsChannelListLength = talentsWithChannelId.length;
        while (talentsWithChannelId.length > 0) {
            const talents = talentsWithChannelId.splice(0, 50);
            log(
                `[INFO] チャンネル情報を取得中... (${
                    talentsChannelListLength - (talentsChannelListLength - talentsWithChannelId.length)
                }/${talentsChannelList.length})`
            );
            const channels = await youtube.channels.list({ id: talents.map((t) => t.channelId) });
            channels.forEach((channel) => {
                const talent = talents.find((t) => t.channelId === channel.id);
                if (talent) {
                    channelsOfTalent.set(talent.name, channel);
                }
            });
            await wait(YOUTUBE_API_WAIT);
        }

        // カスタムURLで情報を取得
        const talentsWithCustomUrl = talentsChannelList.filter((talent) => talent.customUrl);
        for (let i = 0; i < talentsWithCustomUrl.length; i++) {
            const talent = talentsWithCustomUrl[i];
            log(`[INFO] チャンネル情報を取得中... (${talentsChannelListLength + i + 1}/${talentsChannelList.length})`);
            const channels = await youtube.channels.list({ forHandle: talent.customUrl });
            const channel = channels[0];
            if (channel) {
                channelsOfTalent.set(talent.name, channel);
            }
            await wait(YOUTUBE_API_WAIT);
        }
        log("[INFO] YouTubeチャンネルの情報を取得しました。");
    } catch (error) {
        log("[ERROR] YouTubeチャンネルの情報を取得できませんでした。");
        throw error;
    }

    // 6.YouTubeチャンネルデータを作成&保存
    let savedYTChannels: YouTubeChannel<"saved">[];
    try {
        const ytChannelEntities = talents
            .map((talent) => {
                const channel = channelsOfTalent.get(talent.name_jp);
                if (!channel) return null;
                return new YouTubeChannel({
                    channelId: channel.id,
                    customUrl: channel.snippet.customUrl,
                    talentId: null,
                    title: talent.name_jp,
                    icon: channel.snippet.thumbnails.default.url,
                    bannerExternalUrl: channel.brandingSettings.image.bannerExternalUrl,
                    url: `https://www.youtube.com/${channel.snippet.customUrl}`,
                    subscriberCount: Number(channel.statistics.subscriberCount),
                    callbackUrl: "",
                });
            })
            .filter((channel) => channel !== null);

        // 追加データ（グループチャンネル）
        if (data?.talents) {
            ytChannelEntities.push(
                ...data.talents.map((t) => {
                    const channel = channelsOfTalent.get(t.talent.nameJp);
                    if (!channel) throw new Error("追加データのチャンネル情報を取得できませんでした。");
                    return new YouTubeChannel({
                        channelId: channel.id,
                        customUrl: channel.snippet.customUrl,
                        talentId: null,
                        title: t.talent.nameJp,
                        icon: channel.snippet.thumbnails.default.url,
                        url: `https://www.youtube.com/${channel.snippet.customUrl}`,
                        bannerExternalUrl: channel.brandingSettings.image.bannerExternalUrl,
                        subscriberCount: Number(channel.statistics.subscriberCount),
                        callbackUrl: "",
                    });
                })
            );
        }

        savedYTChannels = await Promise.all(
            ytChannelEntities.map((channel) => createYTChannel(channel!, ytChannelsRepo))
        );
        log("[INFO] YouTubeチャンネルデータを作成しました。");
    } catch (error) {
        log("[ERROR] YouTubeチャンネルデータを作成できませんでした。");
        throw error;
    }

    // 7.タレントデータを作成&保存
    try {
        const talentEntities = talents.map((talent) => {
            const detail = talentDetails.get(talent.name_jp);
            const groups = groupsOfTalent.get(talent.name_jp) ?? [];

            // 誕生日を求める
            const birthday = (() => {
                const str = detail?.data.birthday ?? "5月15日";
                const result = str.match(/(\d{1,2})月(\d{1,2})日/);
                const month = result ? result[1] : "5";
                const day = result ? result[2] : "15";
                return new Date(2016, parseInt(month) - 1, parseInt(day)); // 誕生年は2016年に固定
            })();

            // デビュー年月日を求める
            const debut = (() => {
                const str = detail?.data.debut ?? "2017年9月7日";
                const result = str.match(/(\d{4})年(\d{1,2})月(\d{1,2})日/);
                const year = result ? result[1] : "2017";
                const month = result ? result[2] : "9";
                const day = result ? result[3] : "7";
                return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
            })();

            // 所属しているグループを取得
            const talentGroups = savedGroups.filter((group) => groups.some((g) => g.name === group.name));

            // YouTubeチャンネルを取得
            const channelData = channelsOfTalent.get(talent.name_jp);
            const ytChannel = savedYTChannels.find((c) => c.channelId === channelData?.id);

            // フワワのデータをフワモコに変更
            let nameJp = talent.name_jp;
            let nameEn = talent.name_en;
            if (nameJp.startsWith("フワワ")) {
                nameJp = "フワモコ・アビスガード";
                nameEn = "FuwaMoco Abyssgard";
            }

            return new Talent({
                nameJp,
                nameEn,
                icon: "",
                birthday,
                debut,
                youtubeSubscribers: 0,
                activeScore: null,
                isGraduated: talent.isGraduated,
                isGroup: false,
                talentGroups,
                ytChannels: [ytChannel!],
            });
        });

        // 追加データ（グループタレント）
        if (data?.talents) {
            talentEntities.push(
                ...data.talents.map((t) => {
                    const talent = t.talent;
                    const groups = t.groups.map((g) => savedGroups.find((group) => group.name === g)!);
                    const channel = savedYTChannels.find((c) => c.channelId === t.channelId);
                    return new Talent({
                        ...talent,
                        talentGroups: groups,
                        ytChannels: [channel!],
                    });
                })
            );
        }

        // タレントの順番を保持するためfor文を使用
        for (const talent of talentEntities) {
            await createTalent(talent, talentRepo);
        }
        log("[INFO] タレントデータを作成しました。");

        await syncTalentsInfo(talentRepo);
        log("[INFO] タレントデータを同期しました。");
    } catch (error) {
        log("[ERROR] タレントデータを作成できませんでした。");
        throw error;
    }
    log("[INFO] データの初期化が完了しました。");
}
