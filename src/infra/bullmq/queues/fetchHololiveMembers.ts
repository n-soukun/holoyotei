import { Queue, Worker } from "bullmq";
import * as cheerio from "cheerio";
import { connection } from "../../db/ioredis";
import { createPrismaClient } from "@/infra/db/prisma";
import { TalentsRepository } from "@/infra/db/prisma/repositories/TalentsRepository";
import { syncTalentsInfo } from "@/app/services/talent/syncTalentsInfo";
import { TalentGroupsRepository } from "@/infra/db/prisma/repositories/TalentGroupsRepository";
import { TalentGroup } from "@/core/entities/TalentGroup";
import { fetchYouTubeChannelInfoQueue, fetchYouTubeChannelInfoQueueEvents } from "./fetchYouTubeChannelInfo";
import { Talent } from "@/core/entities/Talent";
import { initHoloDataService } from "@/infra/factories/services";
import { AdditionalInputData } from "@/app/services/misc/initHoloData";

const additionalData: AdditionalInputData = {
    talents: [
        {
            groups: ["ホロライブ"],
            channelId: "UCJFZiqLMntJufDCHc6bQixg",
            talent: new Talent({
                nameJp: "hololive",
                nameEn: "hololive",
                icon: "",
                birthday: new Date("2016-9-7"),
                debut: new Date("2017-9-7"),
                youtubeSubscribers: 0,
                isGraduated: false,
                isGroup: true,
            }),
        },
        {
            groups: ["ホロライブEnglish"],
            channelId: "UCotXwY6s8pWmuWd_snKYjhg",
            talent: new Talent({
                nameJp: "hololive English",
                nameEn: "hololive English",
                icon: "",
                birthday: new Date("2016-9-9"),
                debut: new Date("2020-9-9"),
                youtubeSubscribers: 0,
                isGraduated: false,
                isGroup: true,
            }),
        },
        {
            groups: ["ホロライブインドネシア"],
            channelId: "UCfrWoRGlawPQDQxxeIDRP0Q",
            talent: new Talent({
                nameJp: "hololive Indonesia",
                nameEn: "hololive Indonesia",
                icon: "",
                birthday: new Date("2016-4-10"),
                debut: new Date("2020-4-10"),
                youtubeSubscribers: 0,
                isGraduated: false,
                isGroup: true,
            }),
        },
        {
            groups: ["ReGLOSS"],
            channelId: "UC10wVt6hoQiwySRhz7RdOUA",
            talent: new Talent({
                nameJp: "ReGLOSS",
                nameEn: "ReGLOSS",
                icon: "",
                birthday: new Date("2016-9-4"),
                debut: new Date("2023-9-9"),
                youtubeSubscribers: 0,
                isGraduated: false,
                isGroup: true,
            }),
        },
        {
            groups: ["FLOW GLOW"],
            channelId: "UCu2n3qHuOuQIygREMnWeQWg",
            talent: new Talent({
                nameJp: "FLOW GLOW",
                nameEn: "FLOW GLOW",
                icon: "",
                birthday: new Date("2016-11-7"),
                debut: new Date("2023-11-9"),
                youtubeSubscribers: 0,
                isGraduated: false,
                isGroup: true,
            }),
        },
    ],
};

// async function wait(ms: number) {
//     return new Promise((resolve) => setTimeout(resolve, ms));
// }

// type TalentInfo = {
//     talentPageUrl: string;
//     name_jp: string;
//     name_en: string;
//     youtubeUrl: string;
//     groups: number[];
//     isGraduated: boolean;
// };

// async function fetchTalents(): Promise<TalentInfo[]> {
//     const url = "https://hololive.hololivepro.com/talents";

//     // タレント一覧ページを取得
//     const response = await fetch(url);

//     if (!response.ok) {
//         throw new Error(`Failed to fetch ${url}`);
//     }

//     const html = await response.text();
//     const $ = cheerio.load(html);

//     // タレントの一覧を取得
//     let talents: TalentInfo[] = $(".talent_list li a")
//         .map((_, el) => {
//             const url = $(el).attr("href")?.toString();
//             const name_jp_raw = $(el)
//                 .find("h3")
//                 .contents()
//                 .filter(function () {
//                     return this.nodeType === 3;
//                 })
//                 .text()
//                 .trim();

//             // 名前の先頭に"【卒業】TALENT_NAME"のようなカッコが付いている場合は卒業フラグをつける
//             const isGraduated = name_jp_raw.startsWith("【");

//             let name_jp = name_jp_raw.replace(/【.*?】/, ""); // カッコを取り除いた名前
//             let name_en = $(el).find("h3 span").text();

//             // フワモコを１人分にまとめる
//             if (name_jp.endsWith("アビスガード")) {
//                 if (name_jp.startsWith("フワワ")) {
//                     name_jp = "フワモコ・アビスガード";
//                     name_en = "Fuwamoko Abyssgard";
//                 } else {
//                     return null;
//                 }
//             }

//             return {
//                 talentPageUrl: url ?? "",
//                 name_jp: name_jp,
//                 name_en: name_en ?? name_jp,
//                 isGraduated: isGraduated,
//                 groups: [],
//                 youtubeUrl: "",
//             };
//         })
//         .toArray()
//         .filter((talent) => talent !== null);

//     // グループ情報を取得
//     const groups = $(".talent ul li a")
//         .map((_, el) => {
//             const url = $(el).attr("href")?.toString();
//             const name = $(el).text();
//             return {
//                 groupPageUrl: url ?? "",
//                 name: name,
//             };
//         })
//         .toArray()
//         .filter((group) => group.name !== "ALL" && group.name !== "事務所スタッフ");

//     // グループを作成
//     const prisma = createPrismaClient();
//     const talentGroupsRepo = new TalentGroupsRepository(prisma);
//     const savedGroups = await Promise.all(
//         groups.map((group) =>
//             talentGroupsRepo.save(
//                 new TalentGroup({
//                     name: group.name,
//                     icon: "",
//                 })
//             )
//         )
//     );

//     // メンバーが所属しているグループを取得
//     for (let i = 0; i < groups.length; i++) {
//         const group = groups[i];
//         console.log(`Fetching group info: ${group.name} (${i + 1}/${groups.length})`);
//         const groupId = savedGroups.find((g) => g.name === group.name)?.id ?? 0;
//         const response = await fetch(group.groupPageUrl);
//         const html = await response.text();
//         const $ = cheerio.load(html);
//         const members = $(".talent_list li a")
//             .map((_, el) => $(el).attr("href"))
//             .toArray();
//         talents.forEach((talent) => {
//             if (members.includes(talent.talentPageUrl)) {
//                 talent.groups.push(groupId);
//             }
//         });
//         await wait(1000);
//     }

//     // "事務所スタッフ"に所属するタレントを削除
//     talents = talents.filter((talent) => talent.groups.length > 0);

//     // メンバーのYouTube URLを取得
//     for (let i = 0; i < talents.length; i++) {
//         const talent = talents[i];
//         console.log(`Fetching talent info: ${talent?.name_jp} (${i + 1}/${talents.length})`);
//         const response = await fetch(talent.talentPageUrl);
//         const html = await response.text();
//         const $ = cheerio.load(html);
//         const youtubeElem = $(".t_sns li a").filter((_, el) => $(el).text() === "YouTube")[0];
//         const youtubeUrl = $(youtubeElem).attr("href")?.toString();
//         talent.youtubeUrl = youtubeUrl ?? "";
//         await wait(1000);
//     }

//     return talents;
// }

// async function fetchHololiveMembers() {
//     const prisma = createPrismaClient();

//     console.log("Fetching talents...");
//     const talentInfoList = await fetchTalents();
//     console.log(`Fetched ${talentInfoList.length} talents`);

//     // チャンネルIDとカスタムIDを取得
//     const [talentChannelWithIdList, talentChannelWithCustomUrlList] = talentInfoList.reduce(
//         (arr, talent, i) => {
//             const url = talent.youtubeUrl;
//             const channelId = url.match(/channel\/(@?[a-zA-Z0-9_-]+)/)?.[1] ?? "";
//             const customUrl = url.match(/(@[a-zA-Z0-9_-]+)/)?.[1] ?? "";
//             if (channelId) {
//                 arr[0].push(channelId);
//                 talentInfoList[i].youtubeUrl = channelId;
//             } else if (customUrl) {
//                 arr[1].push(customUrl);
//                 talentInfoList[i].youtubeUrl = customUrl.toLowerCase();
//             }
//             return arr;
//         },
//         [[] as string[], [] as string[]]
//     );

//     console.log("Fetching channel info...");
//     // グループチャンネルを追加
//     talentChannelWithIdList.push(...groupChannels.map((i) => i.channelId));
//     // チャンネルIDがあるものを取得
//     const chankSize = 50;
//     const jobList = [];
//     while (talentChannelWithIdList.length > 0) {
//         const chunk = talentChannelWithIdList.splice(0, chankSize);
//         const job = await fetchYouTubeChannelInfoQueue.add("fetch-youtube-channel-info", {
//             channelIdList: chunk,
//         });
//         jobList.push(job);
//     }

//     // ジョブの完了を待機
//     await Promise.all(jobList.map((job) => job.waitUntilFinished(fetchYouTubeChannelInfoQueueEvents)));

//     // カスタムURLがあるものを取得
//     const jobs = await Promise.all(
//         talentChannelWithCustomUrlList.map((i) =>
//             fetchYouTubeChannelInfoQueue.add("fetch-youtube-channel-info", {
//                 customUrl: i,
//             })
//         )
//     );
//     // ジョブの完了を待機
//     await Promise.all(jobs.map((job) => job.waitUntilFinished(fetchYouTubeChannelInfoQueueEvents)));

//     console.log("Saving talents...");
//     for (let i = 0; i < talentInfoList.length; i++) {
//         try {
//             const talent = talentInfoList[i];
//             await prisma.talent.upsert({
//                 where: { name: talent.name_jp },
//                 update: {
//                     name: talent.name_jp,
//                     icon: "",
//                     isGraduated: talent.isGraduated,
//                     ytChannels: {
//                         connect: talent.youtubeUrl.startsWith("@")
//                             ? { customUrl: talent.youtubeUrl }
//                             : { channelId: talent.youtubeUrl },
//                     },
//                     talentGroups: {
//                         connect: talent.groups.map((groupId) => ({ id: groupId })),
//                     },
//                 },
//                 create: {
//                     name: talent.name_jp,
//                     icon: "",
//                     youtubeSubscribers: 0,
//                     isGraduated: talent.isGraduated,
//                     isGroup: false,
//                     ytChannels: {
//                         connect: talent.youtubeUrl.startsWith("@")
//                             ? { customUrl: talent.youtubeUrl }
//                             : { channelId: talent.youtubeUrl },
//                     },
//                     talentGroups: {
//                         connect: talent.groups.map((groupId) => ({ id: groupId })),
//                     },
//                 },
//             });
//         } catch (error) {
//             console.error(error);
//         }
//     }

//     // グループチャンネルを保存
//     for (let i = 0; i < groupChannels.length; i++) {
//         const group = groupChannels[i];
//         await prisma.talent.upsert({
//             where: { name: group.groupName },
//             update: {
//                 name: group.groupName,
//                 icon: "",
//                 isGraduated: group.talent.isGraduated,
//                 ytChannels: {
//                     connect: {
//                         channelId: group.channelId,
//                     },
//                 },
//                 talentGroups: {
//                     connect: {
//                         id: (await prisma.talentGroup.findFirst({ where: { name: group.groupName } }))?.id,
//                     },
//                 },
//             },
//             create: {
//                 name: group.groupName,
//                 icon: "",
//                 isGraduated: group.talent.isGraduated,
//                 isGroup: true,
//                 ytChannels: {
//                     connect: {
//                         channelId: group.channelId,
//                     },
//                 },
//                 talentGroups: {
//                     connect: {
//                         id: (await prisma.talentGroup.findFirst({ where: { name: group.groupName } }))?.id,
//                     },
//                 },
//             },
//         });
//     }

//     console.log("Sync talent icons...");
//     const talentRepo = new TalentsRepository(prisma);
//     await syncTalentsInfo(talentRepo);

//     console.log("Done");
// }

export const fetchHololiveMembersQueue = new Queue("fetchHololiveMembers", { connection });

export const fetchHololiveMembersWorker = new Worker(
    "fetchHololiveMembers",
    async (job) => {
        // await fetchHololiveMembers();
        await initHoloDataService((mes) => {
            job.log(mes);
        }, additionalData);
    },
    { connection, autorun: false }
);
