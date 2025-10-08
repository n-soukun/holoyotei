import { Queue, Worker } from "bullmq";
import { connection } from "../lib/ioredis.js";
import { prisma } from "../lib/prisma.js";
import axios from "axios";
import * as cheerio from "cheerio";
import { Prisma, TalentGroup, YouTubeChannel } from "@holoyotei/db";
import { youtubeClient } from "../lib/youtube.js";
import { youtube_v3 } from "@googleapis/youtube";
import { syncTalentsInfoQueue } from "./syncTalentsInfo.js";

interface AdditionalData {
    talents: {
        groups: string[];
        channelId: string;
        talent: {
            nameJp: string;
            nameEn: string;
            icon: string;
            birthday: Date;
            debut: Date;
            youtubeSubscribers: number;
            isGraduated: boolean;
            isGroup: boolean;
        };
    }[];
}

const additionalData: AdditionalData = {
    talents: [
        {
            groups: ["ホロライブ"],
            channelId: "UCJFZiqLMntJufDCHc6bQixg",
            talent: {
                nameJp: "hololive",
                nameEn: "hololive",
                icon: "",
                birthday: new Date("2016-9-7"),
                debut: new Date("2017-9-7"),
                youtubeSubscribers: 0,
                isGraduated: false,
                isGroup: true,
            },
        },
        {
            groups: ["ホロライブEnglish"],
            channelId: "UCotXwY6s8pWmuWd_snKYjhg",
            talent: {
                nameJp: "hololive English",
                nameEn: "hololive English",
                icon: "",
                birthday: new Date("2016-9-9"),
                debut: new Date("2020-9-9"),
                youtubeSubscribers: 0,
                isGraduated: false,
                isGroup: true,
            },
        },
        {
            groups: ["ホロライブインドネシア"],
            channelId: "UCfrWoRGlawPQDQxxeIDRP0Q",
            talent: {
                nameJp: "hololive Indonesia",
                nameEn: "hololive Indonesia",
                icon: "",
                birthday: new Date("2016-4-10"),
                debut: new Date("2020-4-10"),
                youtubeSubscribers: 0,
                isGraduated: false,
                isGroup: true,
            },
        },
        {
            groups: ["ReGLOSS"],
            channelId: "UC10wVt6hoQiwySRhz7RdOUA",
            talent: {
                nameJp: "ReGLOSS",
                nameEn: "ReGLOSS",
                icon: "",
                birthday: new Date("2016-9-4"),
                debut: new Date("2023-9-9"),
                youtubeSubscribers: 0,
                isGraduated: false,
                isGroup: true,
            },
        },
        {
            groups: ["FLOW GLOW"],
            channelId: "UCu2n3qHuOuQIygREMnWeQWg",
            talent: {
                nameJp: "FLOW GLOW",
                nameEn: "FLOW GLOW",
                icon: "",
                birthday: new Date("2016-11-7"),
                debut: new Date("2023-11-9"),
                youtubeSubscribers: 0,
                isGraduated: false,
                isGroup: true,
            },
        },
    ],
};

const HOLOLIVE_PAGE_WAIT = 1000; // 1秒
const YOUTUBE_API_WAIT = 1000; // 1秒

function wait(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function getTalentsPage(gp?: string) {
    const response = await axios.get("https://hololive.hololivepro.com/talents", {
        params: {
            gp,
        },
    });
    const $ = cheerio.load(response.data);

    // タレントの一覧を取得
    const talents = $(".talent_list li a")
        .map((_, el) => {
            const url = $(el).attr("href")!.toString();
            const pathname = new URL(url).pathname;
            const talentPagtUrl = pathname.split("/").filter(Boolean).pop();

            const jpNameRaw = $(el)
                .find("h3")
                .contents()
                .filter(function () {
                    return this.nodeType === 3;
                })
                .text()
                .trim();

            // 名前の先頭に"【卒業】TALENT_NAME"のようなカッコが付いている場合は卒業フラグをつける
            const isGraduated = jpNameRaw.startsWith("【");

            const name_jp = isGraduated ? jpNameRaw.slice(jpNameRaw.indexOf("】") + 1).trim() : jpNameRaw;
            const name_en = $(el).find("h3 span").text().trim();

            return {
                url: talentPagtUrl ?? "",
                name_jp,
                name_en: name_en !== "" ? name_en : name_jp,
                isGraduated,
            };
        })
        .toArray();

    const groups = $(".talent ul li a")
        .map((_, el) => {
            const url = new URL($(el).attr("href")!.toString());
            const name = $(el).text();
            return {
                url: url.searchParams.get("gp") ?? "",
                name: name,
            };
        })
        .toArray();

    const currentGroup = $(".talent ul li.active a").text();

    return {
        talents,
        groups,
        currentGroup,
    };
}

type getTalentsPageReturn = ReturnType<typeof getTalentsPage> extends Promise<infer T> ? T : never;
type GroupData = getTalentsPageReturn["groups"][number];

async function getTalentPage(path: string) {
    const response = await axios.get("https://hololive.hololivepro.com/talents/" + path);
    const $ = cheerio.load(response.data);

    const jpNameRaw = $()
        .find("h1")
        .contents()
        .filter(function () {
            return this.nodeType === 3;
        })
        .text()
        .trim();

    // 名前の先頭に"【卒業】TALENT_NAME"のようなカッコが付いている場合は卒業フラグをつける
    const isGraduated = jpNameRaw.startsWith("【");

    const name_jp = isGraduated ? jpNameRaw.slice(jpNameRaw.indexOf("】") + 1).trim() : jpNameRaw;
    const name_en = $().find("h1 span").text().trim();

    const catchphrase = $().find(".catch").text();
    const description = $().find("p.txt").text();

    const links = $(".t_sns li a")
        .map((_, el) => {
            return {
                name: $(el).text(),
                url: $(el).attr("href") ?? "",
            };
        })
        .toArray();

    const data = $(".talent_data dl")
        .map((_, el) => {
            const key = $(el).find("dt").text();
            const value = $(el).find("dd").text();
            return {
                key,
                value,
            };
        })
        .toArray();

    const birthday = data.find((d) => d.key === "誕生日")?.value ?? "";
    const debut = data.find((d) => d.key === "初配信日")?.value ?? "";
    const height = data.find((d) => d.key === "身長")?.value ?? "";
    const unitName = data.find((d) => d.key === "ユニット")?.value ?? "";
    const illustrator = data.find((d) => d.key === "イラストレーター")?.value ?? "";

    return {
        name_jp,
        name_en: name_en !== "" ? name_en : name_jp,
        catchphrase,
        description,
        data: {
            birthday,
            debut,
            height,
            unitName,
            illustrator,
        },
        links,
        isGraduated,
    };
}

type getTalentPageReturn = ReturnType<typeof getTalentPage> extends Promise<infer T> ? T : never;

export const fetchHololiveMembersQueue = new Queue("fetchHololiveMembers", { connection });

export const fetchHololiveMembersWorker = new Worker(
    "fetchHololiveMembers",
    async (job) => {
        job.log("[INFO] データの初期化を開始します。");
        // 1.タレントとグループの一覧を取得
        let talents;
        let groups;
        try {
            const { talents: _talents, groups: _groups } = await getTalentsPage();
            job.log("[INFO] タレントとグループの一覧を取得しました。");

            // フワモコをまとめるため、モココを除外
            talents = _talents.filter((talent) => !talent.name_jp.startsWith("モココ"));

            // グループ名とユニット名のみを取得
            groups = _groups.filter((group) => !["ALL", "事務所スタッフ", "卒業生"].includes(group.name));
            await wait(HOLOLIVE_PAGE_WAIT);
        } catch (error) {
            job.log("[ERROR] タレントとグループの一覧を取得できませんでした。");
            throw error;
        }

        //　2.タレントが所属するグループを取得
        const groupsOfTalent: Map<string, GroupData[]> = new Map();
        try {
            job.log("[INFO] タレントが所属するグループを取得します。");
            for (let i = 0; i < groups.length; i++) {
                const group = groups[i];
                if (!group) continue;
                job.log(`[INFO] ${group.name} (${i + 1}/${groups.length})`);
                const { talents } = await getTalentsPage(group.url);
                talents.forEach((talent) => {
                    if (groupsOfTalent.has(talent.name_jp)) {
                        groupsOfTalent.get(talent.name_jp)!.push(group);
                    } else {
                        groupsOfTalent.set(talent.name_jp, [group]);
                    }
                });
                await wait(HOLOLIVE_PAGE_WAIT);
            }
            job.log("[INFO] タレントが所属するグループを取得しました。");

            // グループに所属していないタレントを削除
            talents = talents.filter((talent) => groupsOfTalent.get(talent.name_jp)?.length);
            job.log("[INFO] グループに所属していないタレントを削除しました。");
        } catch (error) {
            job.log("[ERROR] タレントが所属するグループを取得できませんでした。");
            throw error;
        }

        // 3.各タレントの詳細情報を取得
        const talentDetails: Map<string, getTalentPageReturn> = new Map();
        try {
            job.log("[INFO] タレントの詳細情報を取得します。");
            for (let i = 0; i < talents.length; i++) {
                const talent = talents[i];
                if (!talent) continue;
                job.log(`[INFO] ${talent.name_jp} (${i + 1}/${talents.length})`);
                const detail = await getTalentPage(talent.url);

                talentDetails.set(talent.name_jp, detail);
                await wait(HOLOLIVE_PAGE_WAIT);
            }
        } catch (error) {
            job.log("[ERROR] タレントの詳細情報を取得できませんでした。");
            throw error;
        }

        // 4.グループデータを作成&保存
        let savedGroups: TalentGroup[];
        try {
            savedGroups = [];
            // グループの順番を保持するためfor文を使用
            for (const group of groups) {
                const saved = await prisma.talentGroup.create({
                    data: {
                        name: group.name,
                        icon: "",
                    },
                });
                savedGroups.push(saved);
            }
            job.log("[INFO] グループデータを作成しました。");
        } catch (error) {
            job.log("[ERROR] グループデータを作成できませんでした。");
            throw error;
        }

        // 5.YouTubeチャンネルの情報を取得
        const channelsOfTalent: Map<string, youtube_v3.Schema$Channel> = new Map();
        try {
            job.log("[INFO] YouTubeチャンネルの情報を取得します。");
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
            if (additionalData?.talents) {
                talentsChannelList.push(
                    ...additionalData.talents.map((t) => ({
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
                job.log(
                    `[INFO] チャンネル情報を取得中... (${
                        talentsChannelListLength - (talentsChannelListLength - talentsWithChannelId.length)
                    }/${talentsChannelList.length})`
                );
                const channels = await youtubeClient.channels.list({
                    id: talents.map((t) => t.channelId),
                    part: ["snippet", "brandingSettings", "statistics", "id"],
                });
                channels.data.items?.forEach((channel) => {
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
                if (!talent) continue;
                job.log(
                    `[INFO] チャンネル情報を取得中... (${talentsChannelListLength + i + 1}/${
                        talentsChannelList.length
                    })`
                );
                const channels = await youtubeClient.channels.list({
                    forHandle: talent.customUrl,
                    part: ["snippet", "brandingSettings", "statistics", "id"],
                });
                const channel = channels.data.items ? channels.data.items[0] : null;
                if (channel) {
                    channelsOfTalent.set(talent.name, channel);
                }
                await wait(YOUTUBE_API_WAIT);
            }
            job.log("[INFO] YouTubeチャンネルの情報を取得しました。");
        } catch (error) {
            job.log("[ERROR] YouTubeチャンネルの情報を取得できませんでした。");
            throw error;
        }

        // 6.YouTubeチャンネルデータを作成&保存
        let savedYTChannels: YouTubeChannel[];
        try {
            const ytChannelEntities: Prisma.YouTubeChannelCreateInput[] = talents
                .map((talent) => {
                    const channel = channelsOfTalent.get(talent.name_jp);
                    if (!channel || !channel.id || !channel.snippet?.customUrl) return null;
                    return {
                        channelId: channel.id,
                        customUrl: channel.snippet.customUrl,
                        talentId: null,
                        title: talent.name_jp,
                        icon: channel.snippet?.thumbnails?.default?.url ?? "",
                        url: `https://www.youtube.com/${channel.snippet?.customUrl}`,
                        subscriberCount: Number(channel.statistics?.subscriberCount ?? 0),
                        callbackUrl: "",
                    };
                })
                .filter((channel) => channel !== null);

            // 追加データ（グループチャンネル）
            if (additionalData?.talents) {
                ytChannelEntities.push(
                    ...additionalData.talents.map((t) => {
                        const channel = channelsOfTalent.get(t.talent.nameJp);
                        if (!channel || !channel.id || !channel.snippet?.customUrl) {
                            throw new Error("追加データのチャンネル情報を取得できませんでした。");
                        }
                        return {
                            channelId: channel.id,
                            customUrl: channel.snippet.customUrl,
                            talentId: null,
                            title: t.talent.nameJp,
                            icon: channel.snippet.thumbnails?.default?.url ?? "",
                            url: `https://www.youtube.com/${channel.snippet.customUrl}`,
                            subscriberCount: Number(channel.statistics?.subscriberCount ?? 0),
                            callbackUrl: "",
                        };
                    })
                );
            }

            savedYTChannels = await prisma.youTubeChannel.createManyAndReturn({
                data: ytChannelEntities as Prisma.YouTubeChannelCreateInput[],
            });
            job.log("[INFO] YouTubeチャンネルデータを作成しました。");
        } catch (error) {
            job.log("[ERROR] YouTubeチャンネルデータを作成できませんでした。");
            throw error;
        }

        // 7.タレントデータを作成&保存
        try {
            const talentEntities: Prisma.TalentCreateInput[] = talents.map((talent) => {
                const detail = talentDetails.get(talent.name_jp);
                const groups = groupsOfTalent.get(talent.name_jp) ?? [];

                // 誕生日を求める
                const birthday = (() => {
                    const str = detail?.data.birthday ?? "5月15日";
                    const result = str.match(/(\d{1,2})月(\d{1,2})日/);
                    const month = result ? result[1] ?? "5" : "5";
                    const day = result ? result[2] ?? "15" : "15";
                    return new Date(2016, parseInt(month) - 1, parseInt(day)); // 誕生年は2016年に固定
                })();

                // デビュー年月日を求める
                const debut = (() => {
                    const str = detail?.data.debut ?? "2017年9月7日";
                    const result = str.match(/(\d{4})年(\d{1,2})月(\d{1,2})日/);
                    const year = result ? result[1] ?? "2017" : "2017";
                    const month = result ? result[2] ?? "9" : "9";
                    const day = result ? result[3] ?? "7" : "7";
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

                return {
                    nameJp,
                    nameEn,
                    icon: "",
                    birthday,
                    debut,
                    youtubeSubscribers: 0,
                    isGraduated: talent.isGraduated,
                    isGroup: false,
                    talentGroups: {
                        connect: talentGroups.map((group) => ({ id: group.id })),
                    },
                    ytChannels: ytChannel
                        ? {
                              connect: { id: ytChannel.id },
                          }
                        : undefined,
                };
            });

            // 追加データ（グループタレント）
            if (additionalData?.talents) {
                talentEntities.push(
                    ...additionalData.talents.map((t) => {
                        const talent = t.talent;
                        const groups = t.groups.map((g) => savedGroups.find((group) => group.name === g)!);
                        const channel = savedYTChannels.find((c) => c.channelId === t.channelId);
                        return {
                            ...talent,
                            talentGroups: {
                                connect: groups.map((group) => ({ id: group.id })),
                            },
                            ytChannels: channel
                                ? {
                                      connect: { id: channel.id },
                                  }
                                : undefined,
                        };
                    })
                );
            }

            // タレントの順番を保持するためfor文を使用
            for (const talent of talentEntities) {
                // タレントを作成
                const created = await prisma.talent.create({ data: talent });

                // トピックを作成
                await prisma.webPushTopic.create({
                    data: {
                        topic: `/topics/talent_${created.id}`,
                        talent: {
                            connect: {
                                id: created.id,
                            },
                        },
                    },
                });
            }
            job.log("[INFO] タレントデータを作成しました。");

            syncTalentsInfoQueue.add("sync-talents-info", {});
            job.log("[INFO] タレントデータの同期をキューイング。");
        } catch (error) {
            job.log("[ERROR] タレントデータを作成できませんでした。");
            throw error;
        }
        job.log("[INFO] データの初期化が完了しました。");
    },
    { connection, autorun: false }
);
