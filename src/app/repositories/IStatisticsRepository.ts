export interface IStatisticsRepository {
    setTotalLiveViewers(viewers: number): Promise<void>;
    getTotalLiveViewers(): Promise<number>;
}
