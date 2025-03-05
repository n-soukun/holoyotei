import type { CreateProgramDTO } from "@/core/dtos/program/CreateProgramDTO";
import { Program } from "@/core/entities/Program";
import type { IProgramsRepository } from "../../repositories/IProgramsRepository";
import { programChangeEventHandler } from "../events/programChange";
import { ISendNoticeProvider } from "@/app/providers/SendNotice";

export async function createProgram(
    data: CreateProgramDTO<"unsaved">,
    repo: IProgramsRepository,
    sendNoticeProvider: ISendNoticeProvider
): Promise<Program<"saved">> {
    const program = new Program(data);
    const saved = await repo.save(program);
    programChangeEventHandler(null, saved, sendNoticeProvider);
    return saved;
}
