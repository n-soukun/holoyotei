import { ISendNoticeProvider } from "@/app/providers/SendNotice";
import { Program } from "@/core/entities/Program";
import { ProgramStatus } from "@/core/enums/program/ProgramStatus";

export const programChangeEventHandler = async (
    oldData: Program<"saved"> | null,
    newData: Program<"saved"> | null,
    provider: ISendNoticeProvider
) => {
    // ライブ配信が開始した場合
    if (oldData?.status !== ProgramStatus.LIVE && newData?.status === ProgramStatus.LIVE) {
        // データの作成時間と配信開始時間の差が15分未満の場合
        if (
            newData.actualStartTime &&
            newData.actualStartTime.getTime() - newData.createdAt.getTime() < 15 * 60 * 1000
        ) {
            // ゲリラ配信として通知を送信
            await provider.sendStartGuerrillaProgramNotice(newData.id);
            return;
        } else {
            provider.sendStartProgramNotice(newData.id);
        }
    }

    // ライブ配信が作成された場合
    if (oldData === null && newData?.status === ProgramStatus.SCHEDULED) {
        provider.sendCreateProgramNotice(newData.id);
    }
};
