import type { UpdateProgramDTO } from "@/core/dtos/program/UpdateProgramDTO";
import { type Program } from "@/core/entities/Program";
import type { IProgramsRepository } from "../../repositories/IProgramsRepository";
import { ProgramChangeEventHandler } from "../events/programChange";

export async function updateProgram(
    id: number,
    data: Partial<UpdateProgramDTO>,
    repo: IProgramsRepository,
    eventHandler: ProgramChangeEventHandler
): Promise<Program<"saved">> {
    const program = await repo.findById(id);
    if (!program) {
        throw new Error("Program not found");
    }

    const updated = program.update(data);
    const saved = await repo.save(updated);

    eventHandler.handle(program, saved);

    return saved;
}
