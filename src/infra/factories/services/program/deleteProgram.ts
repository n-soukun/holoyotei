import { deleteProgram } from "@/app/services/program/deleteProgram";
import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";
import { createProgramChangeEventHandler } from "../events/programChange";

export async function deleteProgramService(id: number): Promise<void> {
    const prisma = createPrismaClient();
    const repo = new ProgramsRepository(prisma);
    const eventHandler = createProgramChangeEventHandler();
    return deleteProgram(id, repo, eventHandler);
}
