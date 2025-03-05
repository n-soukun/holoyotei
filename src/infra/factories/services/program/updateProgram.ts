import { Program } from "@/core/entities/Program";
import { UpdateProgramDTO } from "@/core/dtos/program/UpdateProgramDTO";
import { updateProgram } from "@/app/services/program/updateProgram";
import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";
import { SendNoticeProvider } from "@/infra/bullmq/providers/SendNotice";

export async function updateProgramService(id: number, data: Partial<UpdateProgramDTO>): Promise<Program<"saved">> {
    const prisma = createPrismaClient();
    const repo = new ProgramsRepository(prisma);
    const provider = new SendNoticeProvider(repo);
    return updateProgram(id, data, repo, provider);
}
