import { getTotalLiveViewers } from "@/app/services/program/getTotalLiveViewers";
import { keyv } from "@/infra/db/keyv";
import { StatisticsRepository } from "@/infra/db/keyv/repositories/StatisticsRepository";

export async function getTotalLiveViewersService() {
    const statisticsRepo = new StatisticsRepository(keyv);
    return getTotalLiveViewers(statisticsRepo);
}
