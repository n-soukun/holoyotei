import { calcTotalLiveViewers } from "@/app/services/program/calcTotalLiveViewers";
import { keyv } from "@/infra/db/keyv";
import { StatisticsRepository } from "@/infra/db/keyv/repositories/StatisticsRepository";
import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";

export async function calcTotalLiveViewersService() {
    const prisma = createPrismaClient();
    const programsRepo = new ProgramsRepository(prisma);
    const statisticsRepo = new StatisticsRepository(keyv);
    return calcTotalLiveViewers(programsRepo, statisticsRepo);
}
