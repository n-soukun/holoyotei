import type { UpdateProgramDTO } from "@/core/dtos/program/UpdateProgramDTO";
import { type Program } from "@/core/entities/Program";
import type { IProgramsRepository } from "../../repositories/IProgramsRepository";

export async function updateProgram(
    id: number,
    data: Partial<UpdateProgramDTO>,
    repo: IProgramsRepository
): Promise<Program<"saved">> {
    const program = await repo.findById(id);
    if (!program) {
        throw new Error("Program not found");
    }

    const updated = program.update(data);
    const saved = await repo.save(updated);
    return saved;
}
