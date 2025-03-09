import { findProgramUniqueOption } from "@/app/services/program/findProgram";
import { findProgramById, findProgramOption } from "@/app/services/program/findProgram";
import { Program } from "@/core/entities/Program";
import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";

export async function findProgramService(
    uniqueKey: findProgramUniqueOption,
    option?: findProgramOption
): Promise<Program<"saved"> | null> {
    const prisma = createPrismaClient();
    const repo = new ProgramsRepository(prisma);
    return findProgramById(uniqueKey, option, repo);
}
