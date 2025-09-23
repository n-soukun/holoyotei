import type { Program } from "@/core/entities/Program";
import type { ProgramStatus } from "@/core/enums/program/ProgramStatus";
import type { TalentsFindByIdOptions, TalentsFindManyOptions } from "./ITalentsRepository";

export interface ProgramsRelationOptions {
    talent?: TalentsFindByIdOptions | boolean;
    colaboTalents?: TalentsFindManyOptions | boolean;
}

export interface ProgramsFindByIdOptions extends ProgramsRelationOptions {}

export interface ProgramsFindManyOptions extends ProgramsRelationOptions {
    cursor?: number;
    take?: number;
    skip?: number;
    status?: ProgramStatus | ProgramStatus[];
    scheduledStartTime?: {
        lt?: Date;
        gt?: Date;
        lte?: Date;
        gte?: Date;
    };
    order?: "asc" | "desc";
    orderBy?: "scheduledStartTime" | "actualStartTime" | "actualEndTime" | "concurrentViewers" | "viewCount";
    updatedAt?: {
        gt?: Date;
        gte?: Date;
        lt?: Date;
        lte?: Date;
    };
}

export interface IProgramsRepository {
    findById(id: number, option?: ProgramsFindByIdOptions): Promise<Program<"saved"> | null>;
    findByVideoId(videoId: string, option?: ProgramsFindByIdOptions): Promise<Program<"saved"> | null>;
    findMany(option?: ProgramsFindManyOptions): Promise<Program<"saved">[]>;
    save(Program: Program): Promise<Program<"saved">>;
    delete(id: number): Promise<void>;
    count(options: ProgramsFindManyOptions): Promise<number>;
}
