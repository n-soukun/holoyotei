import { IHoloyoteiWebAPIProvider } from "@/app/providers/holoyoteiWebAPI";
import { ISendNoticeProvider } from "@/app/providers/SendNotice";
import { Program } from "@/core/entities/Program";
import { ProgramStatus } from "@/core/enums/program/ProgramStatus";
import { pushProgramsToRemote } from "../program/pushProgramsToRemote";
import { IProgramsRepository } from "@/app/repositories/IProgramsRepository";
import { pushTalentsToRemote, TalentWithRelations } from "../talent/pushTalentsToRemote";
import { ITalentsRepository } from "@/app/repositories/ITalentsRepository";
import { Talent } from "@/core/entities/Talent";

export class ProgramChangeEventHandler {
    constructor(
        private programsRepo: IProgramsRepository,
        private talentsRepo: ITalentsRepository,
        private notice: ISendNoticeProvider,
        private api: IHoloyoteiWebAPIProvider
    ) {}

    async handle(oldData: Program<"saved"> | null, newData: Program<"saved"> | null) {
        // 作成 or 配信状態が変更された場合
        if (newData && oldData?.status !== newData?.status) {
            const savedProgram = (await this.programsRepo.findById(newData.id, {
                talent: true,
                colaboTalents: true,
            })) as Program<"saved"> & { talent: Talent<"saved">; colaboTalents: Talent<"saved">[] };
            if (savedProgram) {
                await pushProgramsToRemote([savedProgram], this.api);
                if (savedProgram.talent) {
                    const savedTalent = (await this.talentsRepo.findById(savedProgram.talent.id!, {
                        programs: true,
                        colaboPrograms: true,
                        ytChannels: true,
                        talentGroups: true,
                    })) as TalentWithRelations;
                    if (savedTalent) {
                        await pushTalentsToRemote([savedTalent], this.api);
                    }
                }
            }
        }

        // ライブ配信が開始した場合
        if (oldData?.status !== ProgramStatus.LIVE && newData?.status === ProgramStatus.LIVE) {
            // データの作成時間と配信開始時間の差が15分未満の場合
            if (
                newData.actualStartTime &&
                newData.actualStartTime.getTime() - newData.createdAt.getTime() < 15 * 60 * 1000
            ) {
                // ゲリラ配信として通知を送信
                await this.notice.sendStartGuerrillaProgramNotice(newData.id);
                return;
            } else {
                this.notice.sendStartProgramNotice(newData.id);
            }
        }

        // ライブ配信が作成された場合
        if (oldData === null && newData?.status === ProgramStatus.SCHEDULED) {
            this.notice.sendCreateProgramNotice(newData.id);
        }
    }
}
