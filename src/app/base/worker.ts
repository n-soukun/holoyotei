export type JobLogger = (message: string) => void;

export interface WorkerOption {
    removeOnComplete?: {
        age?: number;
        count?: number;
    };
    removeOnFail?: {
        age?: number;
        count?: number;
    };
}

export abstract class AbstractWorker<T, V> {
    abstract name: string;
    abstract defaultJobOptions?: WorkerOption;

    // Define common methods or properties for all workers here
    abstract processJob(jobData: T, logger?: JobLogger): Promise<V>;
}
