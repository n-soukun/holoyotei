import { IStatisticsRepository } from "@/app/repositories/IStatisticsRepository";
import Keyv from "keyv";

export class StatisticsRepository implements IStatisticsRepository {
    constructor(private keyv: Keyv) {}

    async setTotalLiveViewers(viewers: number): Promise<void> {
        await this.keyv.set("totalLiveViewers", viewers);
    }

    async getTotalLiveViewers(): Promise<number> {
        return (await this.keyv.get("totalLiveViewers")) ?? 0;
    }
}
