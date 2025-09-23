import type { Program } from "@/core/entities/Program";
import type { IProgramsRepository } from "../../repositories/IProgramsRepository";
import { ProgramStatus } from "@/core/enums/program/ProgramStatus";
import { Talent } from "@/core/entities/Talent";

export interface findPublishProgramsOption {
    maxCollaboTalents: number;
}

const defaultOption: findPublishProgramsOption = {
    maxCollaboTalents: 99,
};

export type findPublishProgramsResult = (Program<"saved"> & {
    talent: Talent<"saved">;
    colaboTalents: Talent<"saved">[];
})[];

export async function findPublishPrograms(
    repo: IProgramsRepository,
    option: findPublishProgramsOption = defaultOption
): Promise<findPublishProgramsResult> {
    const now = new Date();

    const oneWeekLater = new Date();
    oneWeekLater.setDate(now.getDate() + 7);
    const oneDayAgo = new Date();
    oneDayAgo.setDate(now.getDate() - 1);

    // 【配信予定番組】
    //  1週間以内の配信を掲載
    //  配信予定から24時間経った場合は掲載を取り下げる
    const getScheduleds = repo.findMany({
        status: [ProgramStatus.SCHEDULED],
        scheduledStartTime: {
            lte: oneWeekLater,
            gt: oneDayAgo,
        },
        talent: true,
        colaboTalents: {
            take: option.maxCollaboTalents,
        },
    }) as Promise<findPublishProgramsResult>;

    // 【配信中の番組】
    const getLives = repo.findMany({
        status: [ProgramStatus.LIVE],
        talent: true,
        colaboTalents: {
            take: option.maxCollaboTalents,
        },
    }) as Promise<findPublishProgramsResult>;

    // 【アーカイブ】
    //  直近の5件を掲載
    const getEndeds = repo.findMany({
        status: ProgramStatus.ENDED,
        orderBy: "actualEndTime",
        order: "desc",
        take: 5,
        talent: true,
        colaboTalents: {
            take: option.maxCollaboTalents,
        },
    }) as Promise<findPublishProgramsResult>;

    const programs = await Promise.all([getScheduleds, getLives, getEndeds]);
    return programs.flat();
}
