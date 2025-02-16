import { syncTalentsInfo } from "@/app/services/talent/syncTalentsInfo";
import { createPrismaClient } from "@/infra/db/prisma";
import { TalentsRepository } from "@/infra/db/prisma/repositories/TalentsRepository";

export async function syncTalentsInfoService(): Promise<void> {
    const prisma = createPrismaClient();
    const repo = new TalentsRepository(prisma);
    return syncTalentsInfo(repo);
}
