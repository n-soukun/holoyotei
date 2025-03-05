import { Queue, Worker } from "bullmq";
import { connection } from "@/infra/db/ioredis";
import { createPrismaClient } from "@/infra/db/prisma";
import { latestSyncD1Date, setLatestSyncD1Date } from "@/infra/db/keyv/latestSync";
import { holoyoteiWebClient } from "@/infra/axios/holoyotei-web";

export interface ProgramListResponse {
    programs: D1Program[];
    size: number;
}

export interface D1Program {
    id: number;
    title: string;
    thumbnail: string;
    scheduledTime: string;
    startTime: string | null;
    endTime: string | null;
    views: number;
    duration: number | null;
    url: string;
    talentId: number | null;
    createdAt: string;
    updatedAt: string;
}

export interface TalentListResponse {
    talents: D1Talent[];
    size: number;
}

export interface D1Talent {
    id: number;
    nameJp: string;
    nameEn: string;
    icon: string;
    status: number;
    youtubeSubscribers: number;
    url: string;
    isGroup: boolean;
    isGraduated: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface ColaboTalentListResponse {
    talents: D1Talent[];
    size: number;
}

function talentDiff(t1: Omit<D1Talent, "createdAt" | "updatedAt">, t2: Omit<D1Talent, "createdAt" | "updatedAt">) {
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

async function syncFull(log: (message: string) => void) {
    const prisma = createPrismaClient();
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

    const d1Talents: Omit<D1Talent, "createdAt" | "updatedAt">[] = talents.map((t) => {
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
            status: status,
            youtubeSubscribers: t.youtubeSubscribers,
            url: t.ytChannels[0].url,
            isGroup: t.isGroup,
            isGraduated: t.isGraduated,
        };
    });

    const talentsResponse = await holoyoteiWebClient.get<TalentListResponse>("/talents").catch((error) => {
        log(`[Error] Failed to get talents: ${error.message}`);
        throw error;
    });
    const remoteD1TalentList = talentsResponse.data;
    getCount += remoteD1TalentList.size;

    const deleteList = remoteD1TalentList.talents.filter((rt) => !d1Talents.some((t) => t.id === rt.id));
    for (const talent of deleteList) {
        await holoyoteiWebClient.delete(`/talents/${talent.id}`);
    }

    log(`[Info] Deleted ${deleteList.length} talents`);

    const updateList = d1Talents.filter((t) => {
        const remote = remoteD1TalentList.talents.find((rt) => rt.id === t.id);
        if (!remote) return true;
        return talentDiff(remote, t);
    });

    for (const talent of updateList) {
        try {
            await holoyoteiWebClient.put(`/talents`, talent);
        } catch (error) {
            log(`[Error] Failed to update talent: ${talent.id}`);
            continue;
        }
    }

    log(`[Info] Updated ${updateList.length} talents`);

    //////////////////////////////
    // Programs                 //
    //////////////////////////////
    const now = new Date();
    const oneWeekLater = new Date();
    oneWeekLater.setDate(now.getDate() + 7);
    const programs = await prisma.program.findMany({
        where: {
            status: {
                in: [0, 1],
            },
            scheduledStartTime: {
                lte: oneWeekLater,
            },
        },
        include: {
            talent: true,
            colaboTalents: true,
        },
        orderBy: {
            scheduledStartTime: "asc",
        },
    });
    const archives = await prisma.program.findMany({
        where: {
            status: 2,
        },
        include: {
            talent: true,
            colaboTalents: true,
        },
        orderBy: {
            actualEndTime: "desc",
        },
        take: 5,
    });

    const colaboTalents: { id: number; talentId: number[] }[] = [];

    const d1Programs: Omit<D1Program, "createdAt" | "updatedAt">[] = programs.concat(archives).map((p) => {
        const talentId = p.colaboTalents.map((t) => t.id);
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

    const programsResponse = await holoyoteiWebClient.get<ProgramListResponse>("/programs").catch((error) => {
        log(`[Error] Failed to get programs: ${error.message}`);
        throw error;
    });
    const remoteD1ProgramList = programsResponse.data;
    getCount += remoteD1ProgramList.size;

    const deleteProgramList = remoteD1ProgramList.programs.filter((rp) => !d1Programs.some((p) => p.id === rp.id));
    for (const program of deleteProgramList) {
        try {
            await holoyoteiWebClient.delete(`/programs/${program.id}`);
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
            await holoyoteiWebClient.put("/programs", program);
        } catch (error) {
            log(`[Error] Failed to update program: ${program.id}`);
            continue;
        }
    }

    log(`[info] Updated ${updateProgramList.length} programs`);

    let updatedColaboTalents = 0;
    for (const ct of colaboTalents) {
        try {
            const colaboTalentsResponse = await holoyoteiWebClient.get<ColaboTalentListResponse>(
                `/programs/${ct.id}/colabo-talents`
            );
            const remoteColaboTalents = colaboTalentsResponse.data;
            getCount += remoteColaboTalents.size;

            const remoteColaboTalentId: number[] = remoteColaboTalents.talents.map((t) => t.id);

            const diff = ct.talentId.filter((id) => !remoteColaboTalentId.includes(id));
            if (diff.length > 0) {
                await holoyoteiWebClient.put(`/programs/${ct.id}/colabo-talents`, {
                    talentId: diff.join(","),
                });
                updatedColaboTalents++;
            }
        } catch (error) {
            log(`[Error] Failed to update colabo talents: ${ct.id}`);
            continue;
        }
    }

    log(`[Info] Updated ${updatedColaboTalents} colabo talents`);

    log(`[Info] Total ${getCount} items`);

    setLatestSyncD1Date(startTime);
}

// TODO: 配信ステータスが変わったタレントが更新されない不具合を修正する
// 配信ステータスが変わってもupdatedAtが更新されないので、更新されたprogramに紐づくタレントは更新するようにする
async function syncOnlyChanges(log: (message: string) => void) {
    const prisma = createPrismaClient();
    const latestSync = await latestSyncD1Date();
    const startTime = new Date();
    let getCount = 0;

    const talents = await prisma.talent.findMany({
        where: {
            isGraduated: false,
            updatedAt: {
                gte: latestSync,
            },
        },
        include: {
            ytChannels: true,
            programs: true,
            colaboPrograms: true,
        },
    });

    const now = new Date();
    const oneWeekLater = new Date();
    oneWeekLater.setDate(now.getDate() + 7);
    const programs = await prisma.program.findMany({
        where: {
            status: {
                in: [0, 1],
            },
            scheduledStartTime: {
                lte: oneWeekLater,
            },
            updatedAt: {
                gte: latestSync,
            },
        },
        include: {
            talent: true,
            colaboTalents: true,
        },
        orderBy: {
            scheduledStartTime: "asc",
        },
    });

    const archives = await prisma.program.findMany({
        where: {
            status: 2,
            updatedAt: {
                gte: latestSync,
            },
        },
        include: {
            talent: true,
            colaboTalents: true,
        },
        orderBy: {
            actualEndTime: "desc",
        },
        take: 5,
    });

    const updatePrograms = programs.concat(archives);

    // 更新されているプログラムに紐づくタレントを取得
    const programTalents = updatePrograms
        .map((p) => p.talent)
        .concat(updatePrograms.flatMap((p) => p.colaboTalents))
        .filter((t) => t !== null);
    const programTalentsIds = programTalents.map((t) => t.id);

    // タレントの更新リストに含まれていない場合は追加
    const talents2Ids = Array.from(new Set(talents.map((t) => t.id))).filter((id) => !talents.some((t) => t.id === id));
    const talents2 = await prisma.talent.findMany({
        where: {
            id: {
                in: programTalentsIds.filter((id) => !talents2Ids.includes(id)),
            },
        },
        include: {
            ytChannels: true,
            programs: true,
            colaboPrograms: true,
        },
    });
    talents.push(...talents2);

    const d1Talents: Omit<D1Talent, "createdAt" | "updatedAt">[] = talents.map((t) => {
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
            status: status,
            youtubeSubscribers: t.youtubeSubscribers,
            url: t.ytChannels[0].url,
            isGroup: t.isGroup,
            isGraduated: t.isGraduated,
        };
    });

    let updatedTalents = 0;
    for (const talent of d1Talents) {
        try {
            const remote = await holoyoteiWebClient.get<D1Talent>(`/talents/${talent.id}`);
            getCount++;
            if (!talentDiff(talent, remote.data)) continue;
            await holoyoteiWebClient.put(`/talents`, talent);
            updatedTalents++;
        } catch (_) {
            log(`[Error] Failed to update talent: ${talent.id}`);
            continue;
        }
    }

    log(`タレントの更新: ${updatedTalents}件`);

    const colaboTalents: { id: number; talentId: number[] }[] = [];

    const d1Programs: Omit<D1Program, "createdAt" | "updatedAt">[] = updatePrograms.map((p) => {
        const talentId = p.colaboTalents.map((t) => t.id);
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

    for (const program of d1Programs) {
        try {
            await holoyoteiWebClient.put("/programs", program);
        } catch (error) {
            log(`[Error] Failed to update program: ${program.id}`);
            continue;
        }
    }

    log(`プログラムの更新: ${d1Programs.length}件`);

    let updatedColaboTalents = 0;
    for (const ct of colaboTalents) {
        try {
            const colaboTalentsResponse = await holoyoteiWebClient.get<ColaboTalentListResponse>(
                `/programs/${ct.id}/colabo-talents`
            );
            const remoteColaboTalents = colaboTalentsResponse.data;
            getCount += remoteColaboTalents.size + 1;

            const remoteColaboTalentId: number[] = remoteColaboTalents.talents.map((t) => t.id);

            const diff = ct.talentId.filter((id) => !remoteColaboTalentId.includes(id));
            if (diff.length > 0) {
                await holoyoteiWebClient.put(`/programs/${ct.id}/colabo-talents`, {
                    talentId: diff.join(","),
                });
                updatedColaboTalents++;
            }
        } catch (error) {
            log(`[Error] Failed to update colabo talents: ${ct.id}`);
            continue;
        }
    }

    log(`コラボタレントの更新: ${updatedColaboTalents}件`);

    log(`読み取りレコード数: ${getCount}件`);

    setLatestSyncD1Date(startTime);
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
