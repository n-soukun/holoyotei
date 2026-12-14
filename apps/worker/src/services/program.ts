import type { Program } from "@holoyotei/db";
import { Prisma } from "@holoyotei/db";
import { prisma } from "../lib/prisma.js";
import { NoticeEventName, sendNoticeService } from "./sendNotice.js";
import { mainYouTubeChannelArgs, type PageParams, ProgramStatus, programTopicName, toSkipTake } from "./shared.js";

/**
 * 番組を作成または更新し、通知トピックを用意して、必要なら通知を送る。
 * 保存とトピックの作成は1つのトランザクションで行う（途中で失敗したら保存も取り消し、トピックのない番組を残さない）。
 */
export async function createProgram(
    createData: Prisma.ProgramCreateInput,
    updateData: Prisma.ProgramUpdateInput,
    log: (message: string) => void
) {
    const where = { platform_videoId: { platform: createData.platform, videoId: createData.videoId } };

    const { oldStatus, program, talent } = await prisma.$transaction(async (tx) => {
        const old = await tx.program.findUnique({ where, select: { status: true } });
        const saved = await tx.program.upsert({
            where,
            create: createData,
            update: updateData,
            include: { talent: true },
        });
        if (saved.talent === null) {
            throw new Error(`タレント情報が見つかりませんでした: ${saved.platform} ${saved.videoId}`);
        }

        // トピックがなければ作る（以前の失敗でトピックが欠けている番組もここで直る）
        if (saved.topicId === null) {
            const topic = programTopicName(saved);
            const connectProgram = { program: { connect: { id: saved.id } } };
            await tx.webPushTopic.upsert({
                where: { topic },
                create: { topic, ...connectProgram },
                update: connectProgram,
            });
            log(`[INFO] トピックを作成しました: ${topic}`);
        }

        const { talent, ...program } = saved;
        return { oldStatus: old?.status ?? null, program, talent };
    });

    //-- 通知送信処理 --//
    if (oldStatus === null && program.status === ProgramStatus.Scheduled) {
        log(`[INFO] 配信予約の通知を送信します: ${program.title}`);
        await sendNoticeService(NoticeEventName.ProgramCreate, program, talent);
    } else if ((oldStatus === null || oldStatus === ProgramStatus.Scheduled) && program.status === ProgramStatus.Live) {
        log(`[INFO] 配信開始の通知を送信します: ${program.title}`);

        // 作成時刻と配信予定時刻の差が15分以内の場合はゲリラ配信として扱う
        const isGuerrilla =
            Math.abs(program.scheduledStartTime.getTime() - program.createdAt.getTime()) <= 15 * 60 * 1000;
        if (isGuerrilla) {
            log(`[INFO] ゲリラ配信として扱います: ${program.title}`);
            await sendNoticeService(NoticeEventName.GuerrillaProgramStart, program, talent);
        } else {
            await sendNoticeService(NoticeEventName.ProgramStart, program, talent);
        }
    }
}

export async function updateProgram(
    where: {
        platform: string;
        videoId: string;
    },
    data: Prisma.ProgramUpdateInput,
    log: (message: string) => void
) {
    const updatedProgram = await prisma.program.update({
        where: {
            platform_videoId: {
                platform: where.platform,
                videoId: where.videoId,
            },
        },
        data,
    });
    log(`[INFO] 番組情報を更新しました: ${updatedProgram.title}`);
}

//==================== 参照系（内部APIから呼ばれる） ====================//

/** 番組に担当タレントとそのメインの YouTube チャンネルを含めるための include */
const programWithTalentInclude = {
    talent: { include: { ytChannels: mainYouTubeChannelArgs } },
} satisfies Prisma.ProgramInclude;
export type ProgramWithTalent = Prisma.ProgramGetPayload<{ include: typeof programWithTalentInclude }>;

export type ProgramSort = "scheduledStartTime" | "-scheduledStartTime" | "actualEndTime" | "-actualEndTime";

/**
 * 番組一覧を取得する。同順位は id 昇順。
 */
export async function listPrograms(params: {
    status: ProgramStatus;
    scheduledBefore?: Date | undefined;
    sort: ProgramSort;
    limit?: number | undefined;
}): Promise<ProgramWithTalent[]> {
    const descending = params.sort.startsWith("-");
    const field = (descending ? params.sort.slice(1) : params.sort) as "scheduledStartTime" | "actualEndTime";

    return prisma.program.findMany({
        where: {
            status: params.status,
            ...(params.scheduledBefore ? { scheduledStartTime: { lt: params.scheduledBefore } } : {}),
        },
        orderBy: [{ [field]: descending ? "desc" : "asc" }, { id: "asc" }],
        include: programWithTalentInclude,
        ...(params.limit ? { take: params.limit } : {}),
    });
}

const programForPlayerSelect = {
    id: true,
    videoId: true,
    title: true,
    status: true,
    url: true,
    scheduledStartTime: true,
    topicId: true,
    platform: true,
    isEmbeddable: true,
    talent: {
        select: { id: true, nameJp: true, nameEn: true, icon: true, youtubeChannelUrl: true },
    },
} satisfies Prisma.ProgramSelect;
export type ProgramForPlayer = Prisma.ProgramGetPayload<{ select: typeof programForPlayerSelect }>;

/** HoloTV プレイヤー用に番組を1件取得する */
export async function getProgramForPlayer(programId: number): Promise<ProgramForPlayer | null> {
    return prisma.program.findUnique({ where: { id: programId }, select: programForPlayerSelect });
}

/** 番組の状態だけを取得する */
export async function getProgramStatus(programId: number): Promise<Pick<Program, "status"> | null> {
    return prisma.program.findUnique({ where: { id: programId }, select: { status: true } });
}

/**
 * HoloTV で再生するおすすめ番組を1件選ぶ。埋め込み可能で omitProgramIds に含まれないものが対象。
 * 1. お気に入りタレントを順に見て、担当番組 → コラボ出演番組の順で配信中のもの
 * 2. 配信中で同接数が最も多いもの
 * 3. 配信予定・配信中のうち開始予定が最も早いもの
 */
export async function getRecommendedProgram(params: {
    userId?: string | undefined;
    omitProgramIds: number[];
}): Promise<{ program: Pick<Program, "id" | "status"> | null; isFavorite: boolean }> {
    const select = { id: true, status: true } satisfies Prisma.ProgramSelect;
    const playable = {
        isEmbeddable: true,
        id: { notIn: params.omitProgramIds },
    } satisfies Prisma.ProgramWhereInput;

    if (params.userId) {
        const liveProgramArgs = {
            where: { ...playable, status: ProgramStatus.Live },
            select,
            orderBy: { scheduledStartTime: "asc" },
            take: 1,
        } satisfies Prisma.ProgramFindManyArgs;

        const favorites = await prisma.favoriteTalentsOnUsers.findMany({
            where: { userId: params.userId },
            select: {
                talent: { select: { programs: liveProgramArgs, colaboPrograms: liveProgramArgs } },
            },
            orderBy: { order: "asc" },
        });

        for (const { talent } of favorites) {
            const program = talent.programs[0] ?? talent.colaboPrograms[0];
            if (program) {
                return { program, isFavorite: true };
            }
        }
    }

    const mostWatched = await prisma.program.findFirst({
        where: { ...playable, status: ProgramStatus.Live, concurrentViewers: { not: null } },
        select,
        orderBy: [{ concurrentViewers: "desc" }],
    });
    if (mostWatched) {
        return { program: mostWatched, isFavorite: false };
    }

    const earliest = await prisma.program.findFirst({
        where: { ...playable, status: { in: [ProgramStatus.Scheduled, ProgramStatus.Live] } },
        select,
        orderBy: [{ scheduledStartTime: "asc" }, { id: "asc" }],
    });
    return { program: earliest, isFavorite: false };
}

/** 配信中の番組の同接数の合計（不明な番組は 0 として数える） */
export async function getTotalLiveViewers(): Promise<number> {
    const result = await prisma.program.aggregate({
        where: { status: ProgramStatus.Live },
        _sum: { concurrentViewers: true },
    });
    return result._sum.concurrentViewers ?? 0;
}

//==================== 管理画面 ====================//

/** 管理画面の番組一覧で並べ替えに使える列 */
export type AdminProgramSortField = "scheduledStartTime" | "status";

export type AdminProgramListParams = PageParams & {
    /** タイトルの部分一致（大文字小文字を区別しない） */
    title?: string | undefined;
    status?: ProgramStatus | undefined;
    /** 担当タレント */
    talentId?: number | undefined;
    /** コラボ出演したタレント */
    colaboTalentId?: number | undefined;
    sort: { field: AdminProgramSortField; desc: boolean }[];
};

/** 管理画面の番組一覧を取得する。並べ替えの指定がなければ id 昇順 */
export async function listProgramsForAdmin(params: AdminProgramListParams): Promise<{ programs: Program[]; count: number }> {
    const where: Prisma.ProgramWhereInput = {
        ...(params.title ? { title: { contains: params.title, mode: "insensitive" } } : {}),
        ...(params.status !== undefined ? { status: params.status } : {}),
        ...(params.talentId !== undefined ? { talentId: params.talentId } : {}),
        ...(params.colaboTalentId !== undefined ? { colaboTalents: { some: { id: params.colaboTalentId } } } : {}),
    };
    const orderBy: Prisma.ProgramOrderByWithRelationInput[] = [
        ...params.sort.map(({ field, desc }) => ({ [field]: desc ? "desc" : "asc" })),
        { id: "asc" },
    ];

    const [programs, count] = await prisma.$transaction([
        prisma.program.findMany({ where, orderBy, ...toSkipTake(params) }),
        prisma.program.count({ where }),
    ]);
    return { programs, count };
}

const programDetailInclude = {
    talent: true,
    colaboTalents: true,
} satisfies Prisma.ProgramInclude;
export type ProgramDetail = Prisma.ProgramGetPayload<{ include: typeof programDetailInclude }>;

/** 番組を担当タレントとコラボタレント付きで取得する */
export async function getProgramDetail(programId: number): Promise<ProgramDetail | null> {
    return prisma.program.findUnique({ where: { id: programId }, include: programDetailInclude });
}

/** 番組とその通知トピックを削除する。存在しなければ false */
export async function deleteProgram(programId: number): Promise<boolean> {
    return (await deletePrograms({ id: programId })) > 0;
}

/** 条件に合う番組と、それぞれの通知トピックを削除する。削除した件数を返す */
export async function deletePrograms(where: Prisma.ProgramWhereInput): Promise<number> {
    return prisma.$transaction(async (tx) => {
        const programs = await tx.program.findMany({ where, select: { id: true, platform: true } });
        if (programs.length === 0) return 0;

        await tx.program.deleteMany({ where: { id: { in: programs.map((p) => p.id) } } });
        await tx.webPushTopic.deleteMany({ where: { topic: { in: programs.map(programTopicName) } } });
        return programs.length;
    });
}

/** チャンネル（配信プラットフォームとそのチャンネルID）に紐付くタレントのIDを返す。なければ null */
export async function getTalentIdByChannel(platform: string, channelId: string): Promise<number | null> {
    const channel = await prisma.youTubeChannel.findUnique({
        where: { platform_channelId: { platform, channelId } },
        select: { talentId: true },
    });
    return channel?.talentId ?? null;
}
