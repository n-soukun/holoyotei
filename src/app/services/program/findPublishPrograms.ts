import type { Program } from "@/core/entities/Program";
import type { IProgramsRepository } from "../../repositories/IProgramsRepository";
import { ProgramStatus } from "@/core/enums/program/ProgramStatus";

export async function findPublishPrograms(repo: IProgramsRepository): Promise<Program<"saved", "relation">[]> {
    const now = new Date();

    const oneWeekLater = new Date();
    oneWeekLater.setDate(now.getDate() + 7);
    const oneDayAgo = new Date();
    oneDayAgo.setDate(now.getDate() - 1);

    // 【配信予定番組】
    //  1週間以内の配信を掲載
    //  配信予定から24時間経った場合は掲載を取り下げる
    const getScheduleds = repo.findMany(
        {
            status: [ProgramStatus.SCHEDULED],
            scheduledStartTime: {
                lte: oneWeekLater,
                gt: oneDayAgo,
            },
        },
        "relation"
    );

    // 【配信中の番組】
    const getLives = repo.findMany(
        {
            status: [ProgramStatus.LIVE],
        },
        "relation"
    );

    // 【アーカイブ】
    //  直近の5件を掲載
    const getEndeds = await repo.findMany(
        {
            status: ProgramStatus.ENDED,
            orderBy: "actualEndTime",
            order: "desc",
            take: 5,
        },
        "relation"
    );

    const programs = await Promise.all([getScheduleds, getLives, getEndeds]);
    return programs.flat();
}
