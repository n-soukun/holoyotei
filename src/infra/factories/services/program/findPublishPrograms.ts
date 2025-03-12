import { Program } from "@/core/entities/Program";
import { findPublishPrograms } from "@/app/services/program/findPublishPrograms";
import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";

export async function findPublishProgramsService(): Promise<Program<"saved", "relation">[]> {
    const prisma = createPrismaClient();
    const repo = new ProgramsRepository(prisma);
    return findPublishPrograms(repo);
}
