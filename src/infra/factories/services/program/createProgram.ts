import { Program } from "@/core/entities/Program";
import { CreateProgramDTO } from "@/core/dtos/program/CreateProgramDTO";
import { createProgram } from "@/app/services/program/createProgram";
import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";

export async function createProgramService(data: CreateProgramDTO<"unsaved">): Promise<Program<"saved">> {
    const prisma = createPrismaClient();
    const repo = new ProgramsRepository(prisma);
    return createProgram(data, repo);
}
