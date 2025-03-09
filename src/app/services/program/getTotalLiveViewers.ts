import { IStatisticsRepository } from "@/app/repositories/IStatisticsRepository";

export async function getTotalLiveViewers(statisticsRepo: IStatisticsRepository): Promise<number> {
    return statisticsRepo.getTotalLiveViewers();
}
