import type { Prisma, Program, Talent } from "@holoyotei/db";
import { isKnownError } from "@holoyotei/db";
import { prisma } from "../lib/prisma.js";
import { fetchYouTubeChannel, toYouTubeChannelData } from "./channel.js";
import {
    mainYouTubeChannelArgs,
    type PageParams,
    ProgramStatus,
    type SidebarTalent,
    talentTopicName,
    toSidebarTalent,
    toSkipTake,
} from "./shared.js";

/** 一覧表示用のタレントの列 */
export const talentSummarySelect = {
    id: true,
    nameJp: true,
    nameEn: true,
    icon: true,
} satisfies Prisma.TalentSelect;
export type TalentSummary = Pick<Talent, keyof typeof talentSummarySelect>;

/** タレント一覧を取得する */
export async function listTalents(params: {
    isGroup?: boolean | undefined;
    isGraduated?: boolean | undefined;
    sort: "nameJp" | "nameEn";
}): Promise<TalentSummary[]> {
    return prisma.talent.findMany({
        where: { isGroup: params.isGroup, isGraduated: params.isGraduated },
        select: talentSummarySelect,
        orderBy: { [params.sort]: "asc" },
    });
}

/** ホバーカードに表示する番組の列 */
const talentCardProgramArgs = {
    where: { status: { in: [ProgramStatus.Scheduled, ProgramStatus.Live] } },
    orderBy: { scheduledStartTime: "asc" },
    take: 1,
    select: {
        title: true,
        thumbnail: true,
        scheduledStartTime: true,
        actualStartTime: true,
        actualEndTime: true,
        url: true,
        topicId: true,
        status: true,
    },
} satisfies Prisma.ProgramFindManyArgs;
type TalentCardProgram = Pick<Program, keyof typeof talentCardProgramArgs.select>;

/** タレントの配信状況。0 = オフライン、1 = 出演中、2 = 配信中 */
export const TalentLiveStatus = {
    Offline: 0,
    Colabo: 1,
    Live: 2,
} as const;
export type TalentLiveStatus = (typeof TalentLiveStatus)[keyof typeof TalentLiveStatus];

export type TalentCard = Pick<Talent, "id" | "nameJp" | "nameEn" | "icon" | "banner"> & {
    status: TalentLiveStatus;
    url: string;
    latestProgram: TalentCardProgram | null;
};

/** タレントのホバーカード用の情報を取得する */
export async function getTalentCard(talentId: number): Promise<TalentCard | null> {
    const talent = await prisma.talent.findUnique({
        where: { id: talentId },
        select: {
            id: true,
            nameJp: true,
            nameEn: true,
            icon: true,
            banner: true,
            programs: talentCardProgramArgs,
            colaboPrograms: talentCardProgramArgs,
            ytChannels: { ...mainYouTubeChannelArgs, select: { url: true } },
        },
    });
    if (!talent) return null;

    const program = talent.programs[0];
    const colaboProgram = talent.colaboPrograms[0];

    let status: TalentLiveStatus = TalentLiveStatus.Offline;
    let url = talent.ytChannels[0]?.url ?? "";
    if (program?.status === ProgramStatus.Live) {
        status = TalentLiveStatus.Live;
        url = program.url;
    } else if (colaboProgram?.status === ProgramStatus.Live) {
        status = TalentLiveStatus.Colabo;
        url = colaboProgram.url;
    }

    return {
        id: talent.id,
        nameJp: talent.nameJp,
        nameEn: talent.nameEn,
        icon: talent.icon,
        banner: talent.banner,
        status,
        url,
        latestProgram: program ?? colaboProgram ?? null,
    };
}

/**
 * サイドバー用のおすすめタレントを取得する。
 * 1. 配信中の番組を同接数の多い順（不明は最後）に並べ、その担当タレント
 * 2. 足りなければ、卒業していない個人タレントを YouTube 登録者数の多い順に補う
 * どちらも omitTalentIds と重複は除く。
 */
export async function listRecommendedTalents(size: number, omitTalentIds: number[]): Promise<SidebarTalent[]> {
    const livePrograms = await prisma.program.findMany({
        where: {
            status: ProgramStatus.Live,
            talentId: { not: null, notIn: omitTalentIds },
        },
        orderBy: [{ concurrentViewers: { sort: "desc", nulls: "last" } }, { id: "asc" }],
        include: { talent: { include: { ytChannels: mainYouTubeChannelArgs } } },
    });

    const result: SidebarTalent[] = [];
    const usedTalentIds = new Set<number>(omitTalentIds);

    for (const program of livePrograms) {
        if (result.length >= size) break;
        if (!program.talent || usedTalentIds.has(program.talent.id)) continue;
        usedTalentIds.add(program.talent.id);
        result.push(toSidebarTalent(program.talent, program));
    }

    if (result.length < size) {
        const popularTalents = await prisma.talent.findMany({
            where: {
                isGraduated: false,
                isGroup: false,
                id: { notIn: [...usedTalentIds] },
            },
            orderBy: { youtubeSubscribers: "desc" },
            take: size - result.length,
            include: { ytChannels: mainYouTubeChannelArgs },
        });
        result.push(...popularTalents.map((talent) => toSidebarTalent(talent, null)));
    }

    return result;
}

//==================== 管理画面 ====================//

export type AdminTalentListParams = PageParams & {
    /** 日本語名の部分一致（大文字小文字を区別しない） */
    nameJp?: string | undefined;
    /** この番組にコラボ出演したタレントに絞る */
    colaboProgramId?: number | undefined;
};

/** 管理画面のタレント一覧を取得する（id 昇順） */
export async function listTalentsForAdmin(params: AdminTalentListParams): Promise<{ talents: Talent[]; count: number }> {
    const where: Prisma.TalentWhereInput = {
        ...(params.nameJp ? { nameJp: { contains: params.nameJp, mode: "insensitive" } } : {}),
        ...(params.colaboProgramId !== undefined ? { colaboPrograms: { some: { id: params.colaboProgramId } } } : {}),
    };
    const [talents, count] = await prisma.$transaction([
        prisma.talent.findMany({ where, orderBy: { id: "asc" }, ...toSkipTake(params) }),
        prisma.talent.count({ where }),
    ]);
    return { talents, count };
}

/** タレントを取得する */
export async function getTalent(talentId: number): Promise<Talent | null> {
    return prisma.talent.findUnique({ where: { id: talentId } });
}

/** 管理画面から登録・編集するタレントの情報 */
export type TalentInput = Pick<Talent, "nameJp" | "nameEn" | "birthday" | "debut" | "isGraduated" | "isGroup"> & {
    /** メインの YouTube チャンネルの URL。アイコン・バナー・登録者数はこのチャンネルから取る */
    youtubeChannelUrl: string;
};

export type SaveTalentResult =
    | { ok: true; talent: Talent }
    | { ok: false; reason: "not_found" | "channel_not_found" | "duplicate_name" };

/**
 * タレントを保存する共通処理。メインの YouTube チャンネルの情報を取得して、
 * タレントの情報とチャンネル（タレントに紐付け）を1つのトランザクションで保存する。
 */
async function saveTalent(
    input: TalentInput,
    write: (tx: Prisma.TransactionClient, data: Prisma.TalentUncheckedCreateInput) => Promise<Talent | null>
): Promise<SaveTalentResult> {
    const channel = await fetchYouTubeChannel(input.youtubeChannelUrl);
    if (!channel) return { ok: false, reason: "channel_not_found" };
    const channelData = toYouTubeChannelData(channel);

    const data: Prisma.TalentUncheckedCreateInput = {
        nameJp: input.nameJp,
        nameEn: input.nameEn,
        birthday: input.birthday,
        debut: input.debut,
        isGraduated: input.isGraduated,
        isGroup: input.isGroup,
        youtubeChannelUrl: input.youtubeChannelUrl,
        icon: channelData.icon,
        banner: channelData.bannerExternalUrl ?? "",
        youtubeSubscribers: channelData.subscriberCount,
    };

    try {
        const talent = await prisma.$transaction(async (tx) => {
            const talent = await write(tx, data);
            if (!talent) return null;
            await tx.youTubeChannel.upsert({
                where: { platform_channelId: { platform: "YouTube", channelId: channelData.channelId } },
                create: { ...channelData, talentId: talent.id },
                update: { ...channelData, talentId: talent.id },
            });
            return talent;
        });
        return talent ? { ok: true, talent } : { ok: false, reason: "not_found" };
    } catch (error) {
        // 日本語名・英語名（またはチャンネルの customUrl）が重複している
        if (isKnownError(error) === "P2002") return { ok: false, reason: "duplicate_name" };
        throw error;
    }
}

/** タレントを作成し、通知トピックも作る */
export async function createTalent(input: TalentInput): Promise<SaveTalentResult> {
    return saveTalent(input, async (tx, data) => {
        const talent = await tx.talent.create({ data });
        const topic = talentTopicName(talent.id);
        await tx.webPushTopic.upsert({
            where: { topic },
            create: { topic, talent: { connect: { id: talent.id } } },
            update: { talent: { connect: { id: talent.id } } },
        });
        return talent;
    });
}

/** タレントを更新する */
export async function updateTalent(talentId: number, input: TalentInput): Promise<SaveTalentResult> {
    return saveTalent(input, async (tx, data) => {
        const exists = await tx.talent.findUnique({ where: { id: talentId }, select: { id: true } });
        if (!exists) return null;
        return tx.talent.update({ where: { id: talentId }, data });
    });
}

/** タレントとその通知トピックを削除する。存在しなければ false */
export async function deleteTalent(talentId: number): Promise<boolean> {
    return prisma.$transaction(async (tx) => {
        const { count } = await tx.talent.deleteMany({ where: { id: talentId } });
        if (count === 0) return false;
        await tx.webPushTopic.deleteMany({ where: { topic: talentTopicName(talentId) } });
        return true;
    });
}

/** holo-relation-map 用のエクスポートデータ1件分 */
export type HoloRelationMapTalent = {
    channelId: string;
    customUrl: string;
    uploadPlaylistId: string;
    icon: string;
    name: string;
    groups: string[];
};

/** holo-relation-map 用に、グループを除くタレントとメインの YouTube チャンネルを書き出す */
export async function exportTalentsForHoloRelationMap(): Promise<HoloRelationMapTalent[]> {
    const talents = await prisma.talent.findMany({
        where: { isGroup: false },
        orderBy: { id: "asc" },
        include: {
            ytChannels: { where: { platform: "YouTube" }, ...mainYouTubeChannelArgs },
            talentGroups: { select: { name: true } },
        },
    });

    return talents.map((talent) => {
        const channel = talent.ytChannels[0];
        return {
            channelId: channel?.channelId ?? "",
            customUrl: channel?.customUrl ?? "",
            // アップロード動画の再生リスト ID はチャンネル ID の先頭 UC を UU にしたもの
            uploadPlaylistId: channel?.channelId ? channel.channelId.replace(/^UC/, "UU") : "",
            icon: talent.icon,
            name: talent.nameJp,
            groups: talent.talentGroups.map((group) => group.name),
        };
    });
}
