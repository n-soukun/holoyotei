import type { Prisma, Program, Talent } from "@holoyotei/db";
import { prisma } from "../lib/prisma.js";
import { mainYouTubeChannelArgs, ProgramStatus, SidebarTalent, toSidebarTalent } from "./shared.js";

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
