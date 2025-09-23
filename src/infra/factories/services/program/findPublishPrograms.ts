import { findPublishPrograms, findPublishProgramsResult } from "@/app/services/program/findPublishPrograms";
import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";

export async function findPublishProgramsService(): Promise<findPublishProgramsResult> {
    const prisma = createPrismaClient();
    const repo = new ProgramsRepository(prisma);
    return findPublishPrograms(repo);
}
