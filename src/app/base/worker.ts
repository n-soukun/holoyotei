export type JobLogger = (message: string) => void;

export interface Worker<T> {
    name: string;
    processJob(jobData: T, logger?: JobLogger): Promise<void>;
}

export class AbstractWorker implements Worker<any> {
    constructor() {
        // This is an abstract class, so it should not be instantiated directly.
        if (new.target === AbstractWorker) {
            throw new TypeError("Cannot construct AbstractWorker instances directly");
        }
    }

    name = "AbstractWorker";

    // Define common methods or properties for all workers here
    async processJob(jobData: any, logger?: JobLogger): Promise<void> {
        throw new Error("Method 'processJob' must be implemented.");
    }
}
