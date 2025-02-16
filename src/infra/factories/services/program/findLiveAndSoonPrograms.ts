import { findLiveAndSoonPrograms, findLiveandSoonProgramsOption } from "@/app/services/program/findLiveAndSoonPrograms";
import { Program } from "@/core/entities/Program";
import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";

export async function findLiveAndSoonProgramsService(
    option?: Partial<findLiveandSoonProgramsOption>
): Promise<Program<"saved">[]> {
    const prisma = createPrismaClient();
    const repo = new ProgramsRepository(prisma);
    return findLiveAndSoonPrograms(option, repo);
}
