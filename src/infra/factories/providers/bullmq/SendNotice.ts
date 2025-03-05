import { SendNoticeProvider } from "@/infra/bullmq/providers/sendNotice";
import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";

export function createSendNoticeProvider() {
    const prisma = createPrismaClient();
    const programsRepo = new ProgramsRepository(prisma);
    const provider = new SendNoticeProvider(programsRepo);
    return provider;
}
