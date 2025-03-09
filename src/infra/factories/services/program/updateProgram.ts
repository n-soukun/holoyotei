import { Program } from "@/core/entities/Program";
import { UpdateProgramDTO } from "@/core/dtos/program/UpdateProgramDTO";
import { updateProgram } from "@/app/services/program/updateProgram";
import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";
import { createProgramChangeEventHandler } from "../events/programChange";

export async function updateProgramService(id: number, data: Partial<UpdateProgramDTO>): Promise<Program<"saved">> {
    const prisma = createPrismaClient();
    const repo = new ProgramsRepository(prisma);
    const eventHandler = createProgramChangeEventHandler();
    return updateProgram(id, data, repo, eventHandler);
}
