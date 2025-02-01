import type { CreateProgramDTO } from "@/core/dtos/program/CreateProgramDTO";
import { Program, type Program } from "@/core/entities/Program";
import type { IProgramsRepository } from "../../repositories/IProgramsRepository";

export async function createProgram(
    data: CreateProgramDTO<"unsaved">,
    repo: IProgramsRepository
): Promise<Program<"saved">> {
    const program = new Program(data);
    const saved = await repo.save(program);
    return saved;
}
