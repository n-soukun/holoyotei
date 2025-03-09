import type { CreateProgramDTO } from "@/core/dtos/program/CreateProgramDTO";
import { Program } from "@/core/entities/Program";
import type { IProgramsRepository } from "../../repositories/IProgramsRepository";
import { ProgramChangeEventHandler } from "../events/programChange";

export async function createProgram(
    data: CreateProgramDTO<"unsaved">,
    repo: IProgramsRepository,
    eventHandler: ProgramChangeEventHandler
): Promise<Program<"saved">> {
    const program = new Program(data);
    const saved = await repo.save(program);
    eventHandler.handle(null, saved);
    return saved;
}
