import type { Program } from "@/core/entities/Program";
import type { IProgramsRepository } from "../../repositories/IProgramsRepository";

export async function findProgramById(id: number, repo: IProgramsRepository): Promise<Program<"saved"> | null> {
    const program = await repo.findById(id);
    return program;
}
