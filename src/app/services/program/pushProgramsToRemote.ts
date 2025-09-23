import { Program } from "@/core/entities/Program";
import { D1Program, IHoloyoteiWebAPIProvider } from "@/app/providers/holoyoteiWebAPI";
import { Talent } from "@/core/entities/Talent";

function toD1Program(program: Program<"saved">): D1Program {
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

export async function pushProgramsToRemote(
    programs: (Program<"saved"> & { colaboTalents: Talent<"saved">[] })[],
    api: IHoloyoteiWebAPIProvider
) {
    for (const program of programs) {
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
    }
}
