import { IProgramsRepository } from "@/app/repositories/IProgramsRepository";
import { IStatisticsRepository } from "@/app/repositories/IStatisticsRepository";

export async function calcTotalLiveViewers(
    programsRepo: IProgramsRepository,
    statisticsRepo: IStatisticsRepository
): Promise<void> {
    const programs = await programsRepo.findMany({
        status: 1,
    });

    const total = programs.reduce((acc, program) => acc + (program.concurrentViewers ?? 0), 0);
    statisticsRepo.setTotalLiveViewers(total);
}
