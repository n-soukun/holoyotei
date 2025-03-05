import { deleteProgram } from "@/app/services/program/deleteProgram";
import { SendNoticeProvider } from "@/infra/bullmq/providers/sendNotice";
import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";

export async function deleteProgramService(id: number): Promise<void> {
    const prisma = createPrismaClient();
    const repo = new ProgramsRepository(prisma);
    const provider = new SendNoticeProvider(repo);
    return deleteProgram(id, repo, provider);
}
