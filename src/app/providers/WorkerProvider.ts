import { WorkerOption } from "../base/worker";

export interface FlowData {
    name: string;
    workerName: string;
    data: any;
    opts?: WorkerOption;
    children?: FlowData[];
}

export interface IWorkerProvider {
    addQueue<T>(workerName: string, jobData: T): Promise<void>;
    addFlow(data: FlowData): Promise<void>;
}
