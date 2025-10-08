import { Queue, Worker } from "bullmq";
import type { Program, Talent, YouTubeChannel } from "@holoyotei/db";
import { connection } from "../lib/ioredis.js";
import { prisma } from "../lib/prisma.js";
import { keyv } from "../lib/keyv.js";
import { createHoloyoteiWebAPIProvider } from "../lib/holoyoteiWeb.js";
import { D1Program, D1Talent } from "../types/d1.js";

type ProgramWithRelations = Program & { colaboTalents: Talent[]; talent: Talent | null };
type TalentWithRelations = Talent & { ytChannels: YouTubeChannel[]; programs: Program[]; colaboPrograms: Program[] };

function toD1Talent(talent: TalentWithRelations): D1Talent {
    const program = talent.programs.find((p) => p.status === 1);
    const colabo = talent.colaboPrograms.find((p) => p.status === 1);
    const status = program ? 2 : colabo ? 1 : 0; // 2: 配信中, 1: 出演中, 0: オフライン
    return {
        id: talent.id,
        nameJp: talent.nameJp,
        nameEn: talent.nameEn,
        icon: talent.icon,
        status: status,
        youtubeSubscribers: talent.youtubeSubscribers,
        url: program?.url ?? colabo?.url ?? talent.ytChannels[0]?.url ?? "",
        isGroup: talent.isGroup,
        isGraduated: talent.isGraduated,
        createdAt: talent.createdAt.toISOString(),
        updatedAt: talent.updatedAt.toISOString(),
    };
}

function talentDiff(t1: D1Talent, t2: D1Talent): boolean {
    return (
        t1.nameJp !== t2.nameJp ||
        t1.nameEn !== t2.nameEn ||
        t1.icon !== t2.icon ||
        t1.status !== t2.status ||
        t1.youtubeSubscribers !== t2.youtubeSubscribers ||
        t1.url !== t2.url ||
        t1.isGroup !== t2.isGroup ||
        t1.isGraduated !== t2.isGraduated
    );
}

async function pushTalentsToRemote(
    talents: TalentWithRelations[],
    log: (mes: string, error: boolean) => void
): Promise<void> {
    const api = createHoloyoteiWebAPIProvider();
    for (const talent of talents) {
        try {
            const d1Talent = toD1Talent(talent);
            const remoteTalent = await api.talents.get(d1Talent.id).catch(() => {
                throw new Error("タレント情報の取得に失敗しました: " + d1Talent.id);
            });
            if (!remoteTalent) {
                await api.talents.create(d1Talent).catch(() => {
                    throw new Error("タレント情報の登録に失敗しました: " + d1Talent.id);
                });
            } else {
                if (talentDiff(d1Talent, remoteTalent)) {
                    await api.talents.update(d1Talent.id, d1Talent).catch(() => {
                        throw new Error("タレント情報の更新に失敗しました: " + d1Talent.id);
                    });
                }
            }
        } catch (error) {
            log((error as Error).message, true);
            continue;
        }
    }
}

function toD1Program(program: ProgramWithRelations): D1Program {
    return {
        id: program.id,
        title: program.title,
        thumbnail: program.thumbnail,
        scheduledTime: program.scheduledStartTime.toISOString(),
        startTime: program.actualStartTime?.toISOString() ?? null,
        endTime: program.actualEndTime?.toISOString() ?? null,
        views: program.concurrentViewers ?? program.viewCount ?? 0,
        duration: program.duration,
        url: program.url,
        talentId: program.talentId,
        createdAt: program.createdAt.toISOString(),
        updatedAt: program.updatedAt.toISOString(),
    };
}

function programDiff(p1: D1Program, p2: D1Program): boolean {
    return (
        p1.title !== p2.title ||
        p1.thumbnail !== p2.thumbnail ||
        p1.scheduledTime !== p2.scheduledTime ||
        p1.startTime !== p2.startTime ||
        p1.endTime !== p2.endTime ||
        p1.views !== p2.views ||
        p1.duration !== p2.duration ||
        p1.url !== p2.url ||
        p1.talentId !== p2.talentId
    );
}

async function pushProgramsToRemote(programs: ProgramWithRelations[], log: (mes: string, error: boolean) => void) {
    const api = createHoloyoteiWebAPIProvider();
    for (const program of programs) {
        try {
            const d1Program = toD1Program(program);
            const remoteProgram = await api.programs.get(d1Program.id).catch(() => {
                throw new Error("番組情報の取得に失敗しました: " + d1Program.id);
            });
            if (!remoteProgram) {
                await api.programs.create(d1Program).catch(() => {
                    throw new Error("番組情報の登録に失敗しました: " + d1Program.id);
                });
            } else {
                if (programDiff(d1Program, remoteProgram)) {
                    await api.programs.update(d1Program.id, d1Program).catch(() => {
                        throw new Error("番組情報の更新に失敗しました: " + d1Program.id);
                    });
                }
            }

            // 関連タレントの更新
            const remoteColaboTalents = await api.programs.colaboTalents.list(d1Program.id).catch(() => {
                throw new Error("番組に関連するタレントの取得に失敗しました: " + d1Program.id);
            });
            const remoteColaboTalentsIdList = remoteColaboTalents.talents.map((t) => t.id);
            const diff = program.colaboTalents.filter((pt) => !remoteColaboTalentsIdList.includes(pt.id!));
            if (diff.length > 0) {
                const talentIdList = program.colaboTalents.map((pt) => pt.id).filter((id) => id !== null);
                await api.programs.colaboTalents.set(d1Program.id, talentIdList).catch(() => {
                    throw new Error("番組に関連するタレントの更新に失敗しました: " + d1Program.id);
                });
            }
        } catch (error) {
            log((error as Error).message, true);
            continue;
        }
    }
}

async function getPublishPrograms(): Promise<ProgramWithRelations[]> {
    const oneWeekAgo = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7); // 1週間後
    const oneDayAfterScheduled = new Date(Date.now() - 1000 * 60 * 60 * 24); // 1日前
    const liveAndSchedules = await prisma.program.findMany({
        where: {
            OR: [
                {
                    status: 1, // 配信中
                },
                {
                    status: 0, // 1週間後までの配信予定。ただし、配信開始していないのに24時間以上経過したものは除外
                    scheduledStartTime: {
                        gte: oneDayAfterScheduled,
                        lte: oneWeekAgo,
                    },
                },
            ],
        },
        include: { talent: true, colaboTalents: true },
        orderBy: { scheduledStartTime: "asc" },
    });
    const archives = await prisma.program.findMany({
        where: {
            status: 2, // 終了済み
        },
        include: { talent: true, colaboTalents: true },
        orderBy: { scheduledStartTime: "desc" },
        take: 5, // 直近5件
    });
    return [...liveAndSchedules, ...archives];
}

async function syncFull(log: (message: string) => void) {
    const api = createHoloyoteiWebAPIProvider();
    const startTime = new Date();
    let getCount = 0;

    //////////////////////////////
    // Talents                  //
    //////////////////////////////

    const talents = await prisma.talent.findMany({
        where: {
            isGraduated: false,
        },
        include: {
            ytChannels: true,
            programs: true,
            colaboPrograms: true,
        },
    });

    const d1Talents: D1Talent[] = talents.map((t) => {
        let status;
        if (t.programs.some((p) => p.status === 1)) {
            status = 2;
        } else if (t.colaboPrograms.some((p) => p.status === 1)) {
            status = 1;
        } else {
            status = 0;
        }

        return {
            id: t.id,
            nameJp: t.nameJp,
            nameEn: t.nameEn,
            icon: t.icon,
            banner: t.ytChannels[0]?.bannerExternalUrl ?? "",
            status: status,
            youtubeSubscribers: t.youtubeSubscribers,
            url: t.ytChannels[0]?.url ?? "",
            isGroup: t.isGroup,
            isGraduated: t.isGraduated,
            createdAt: t.createdAt.toISOString(),
            updatedAt: t.updatedAt.toISOString(),
        };
    });

    const remoteD1TalentList = await api.talents.list().catch((error: unknown) => {
        if (error instanceof Error) {
            log(`[Error] Failed to get talents: ${error.message}`);
        } else {
            log(`[Error] Failed to get talents`);
        }
        throw error;
    });
    getCount += remoteD1TalentList.size;

    const deleteList = remoteD1TalentList.talents.filter((rt) => !d1Talents.some((t) => t.id === rt.id));
    for (const talent of deleteList) {
        await api.talents.delete(talent.id).catch((error) => {
            log(`[Error] Failed to delete talent: ${talent.id}`);
        });
    }

    log(`[Info] Deleted ${deleteList.length} talents`);

    const updateList = d1Talents.filter((t) => {
        const remote = remoteD1TalentList.talents.find((rt) => rt.id === t.id);
        if (!remote) return true;
        return talentDiff(remote, t);
    });

    for (const talent of updateList) {
        try {
            const remoteTalent = await api.talents.get(talent.id);
            if (remoteTalent) {
                await api.talents.update(talent.id, talent);
            } else {
                await api.talents.create(talent);
            }
        } catch (error) {
            log(`[Error] Failed to update talent: ${talent.id}`);
            continue;
        }
    }

    log(`[Info] Updated ${updateList.length} talents`);

    //////////////////////////////
    // Programs                 //
    //////////////////////////////
    const publishPrograms = await getPublishPrograms();

    const colaboTalents: { id: number; talentId: number[] }[] = [];

    const d1Programs: Omit<D1Program, "createdAt" | "updatedAt">[] = publishPrograms.map((p) => {
        const talentId = p.colaboTalents.map((t) => t.id).filter((id) => id !== null);
        colaboTalents.push({ id: p.id, talentId });
        return {
            id: p.id,
            title: p.title,
            thumbnail: p.thumbnail,
            scheduledTime: p.scheduledStartTime.toISOString(),
            startTime: p.actualStartTime?.toISOString() ?? null,
            endTime: p.actualEndTime?.toISOString() ?? null,
            views: p.status === 1 ? p.concurrentViewers ?? 0 : p.status === 2 ? p.viewCount ?? 0 : 0,
            duration: p.duration,
            url: p.url,
            talentId: p.talent?.id ?? null,
        };
    });

    const remoteD1ProgramList = await api.programs.list().catch((error) => {
        log(`[Error] Failed to get programs: ${error.message}`);
        throw error;
    });
    getCount += remoteD1ProgramList.size;

    const deleteProgramList = remoteD1ProgramList.programs.filter((rp) => !d1Programs.some((p) => p.id === rp.id));
    for (const program of deleteProgramList) {
        try {
            await api.programs.delete(program.id);
        } catch (error) {
            log(`[Error] Failed to delete program: ${program.id}`);
            continue;
        }
    }

    log(`[Info] Deleted ${deleteProgramList.length} programs`);

    const updateProgramList = d1Programs.filter((p) => {
        const remote = remoteD1ProgramList.programs.find((rp) => rp.id === p.id);
        if (!remote) return true;
        const diff: boolean[] = [];
        diff.push(remote.title !== p.title);
        diff.push(remote.thumbnail !== p.thumbnail);
        diff.push(remote.scheduledTime !== p.scheduledTime);
        diff.push(remote.startTime !== p.startTime);
        diff.push(remote.endTime !== p.endTime);
        diff.push(remote.views !== p.views);
        diff.push(remote.duration !== p.duration);
        diff.push(remote.url !== p.url);
        diff.push(remote.talentId !== p.talentId);
        return diff.some((d) => d);
    });

    for (const program of updateProgramList) {
        try {
            const remoteProgram = await api.programs.get(program.id);
            if (remoteProgram) {
                await api.programs.update(program.id, program);
            } else {
                await api.programs.create(program);
            }
        } catch (error) {
            log(`[Error] Failed to update program: ${program.id}`);
            continue;
        }
    }

    log(`[info] Updated ${updateProgramList.length} programs`);

    let updatedColaboTalents = 0;
    for (const ct of colaboTalents) {
        try {
            const remoteColaboTalents = await api.programs.colaboTalents.list(ct.id);
            getCount += remoteColaboTalents.size;

            const remoteColaboTalentId: number[] = remoteColaboTalents.talents.map((t) => t.id);

            const diff = ct.talentId.filter((id) => !remoteColaboTalentId.includes(id));
            if (diff.length > 0) {
                await api.programs.colaboTalents.set(ct.id, diff);
                updatedColaboTalents++;
            }
        } catch (error) {
            log(`[Error] Failed to update colabo talents: ${ct.id}`);
            continue;
        }
    }

    log(`[Info] Updated ${updatedColaboTalents} colabo talents`);

    log(`[Info] Total ${getCount} items`);

    // DBの更新が完了した時点で同期日時を保存
    await keyv.set("latestSyncD1Date", startTime);

    log(`[Info] Sync finished at ${new Date().toISOString()}`);
}

// TODO: 配信ステータスが変わったタレントが更新されない不具合を修正する
// 配信ステータスが変わってもupdatedAtが更新されないので、更新されたprogramに紐づくタレントは更新するようにする
async function syncOnlyChanges(log: (message: string) => void) {
    // const talentsRepo = new TalentsRepository(prisma);
    const _latestSync = await keyv.get<string>("latestSyncD1Date");
    const latestSync = _latestSync ? new Date(_latestSync) : null;
    const startTime = new Date();

    if (latestSync) {
        log(`[Info] Latest sync date: ${latestSync.toISOString()}`);
    } else {
        log(`[Info] Latest sync date is not found`);
    }

    const talents = await prisma.talent.findMany({
        where: {
            isGraduated: false,
            updatedAt: latestSync ? { gte: latestSync } : {},
        },
        include: {
            ytChannels: true,
            programs: true,
            colaboPrograms: true,
        },
    });

    const publishPrograms = await getPublishPrograms();

    // 更新されているプログラムに紐づくタレントを取得
    const programTalents = publishPrograms
        .map((p) => p.talent)
        .concat(publishPrograms.flatMap((p) => p.colaboTalents))
        .filter((t) => t !== null);
    const programTalentsIds = programTalents.map((t) => t.id);

    // タレントの更新リストに含まれていない場合は追加
    const talents2Ids = Array.from(new Set(talents.map((t) => t.id))).filter((id) => !talents.some((t) => t.id === id));
    const talents2 = await prisma.talent.findMany({
        where: {
            id: { in: talents2Ids },
            isGraduated: false,
        },
        include: {
            ytChannels: true,
            programs: true,
            colaboPrograms: true,
        },
    });
    talents.push(...talents2);

    const logger = (mes: string, error: boolean = false) => {
        if (error) {
            log(`[Error] ${mes}`);
        } else {
            log(`[Info] ${mes}`);
        }
    };

    await Promise.all([pushTalentsToRemote(talents, logger), pushProgramsToRemote(publishPrograms, logger)]);

    await keyv.set("latestSyncD1Date", startTime.toISOString());
    log(`[Info] Sync finished at ${new Date().toISOString()}`);

    log(`[Info] Updated ${talents.length} talents and ${publishPrograms.length} programs`);
}

export interface syncD1DataJobData {
    mode: "full" | "only-changes";
}

export const syncD1DataQueue = new Queue<syncD1DataJobData>("syncD1Data", {
    connection,
    defaultJobOptions: {
        removeOnComplete: {
            age: 60 * 60, // 1時間保持,
            count: 100, // 最大100件保持
        },
        removeOnFail: {
            age: 60 * 60 * 24, // 24時間保持
        },
    },
});

export const syncD1DataWorker = new Worker<syncD1DataJobData>(
    "syncD1Data",
    async (job) => {
        const mode = job.data.mode;

        if (mode === "full") {
            await syncFull((message) => {
                job.log(message);
            });
        } else {
            await syncOnlyChanges((message) => {
                job.log(message);
            });
        }
    },
    {
        connection,
        autorun: false,
    }
);
