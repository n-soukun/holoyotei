import { Program } from "@/core/entities/Program";
import { CreateProgramDTO } from "@/core/dtos/program/CreateProgramDTO";
import { createProgram } from "@/app/services/program/createProgram";
import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";
import { SendNoticeProvider } from "@/infra/bullmq/providers/sendNotice";

export async function createProgramService(data: CreateProgramDTO<"unsaved">): Promise<Program<"saved">> {
    const prisma = createPrismaClient();
    const repo = new ProgramsRepository(prisma);
    const provider = new SendNoticeProvider(repo);
    return createProgram(data, repo, provider);
}
