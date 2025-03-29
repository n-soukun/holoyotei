import { EntityState, EntityType } from "@/core/base/Entity";
import type { Program } from "@/core/entities/Program";
import { ProgramStatus } from "@/core/enums/program/ProgramStatus";

export interface ProgramsFindManyOptions {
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
    findById<Type extends EntityType = "normal">(id: number, type?: Type): Promise<Program<"saved", Type> | null>;
    findByVideoId<Type extends EntityType = "normal">(
        videoId: string,
        type?: Type
    ): Promise<Program<"saved", Type> | null>;
    findMany<Type extends EntityType = "normal">(
        option: ProgramsFindManyOptions,
        type?: Type
    ): Promise<Program<"saved", Type>[]>;
    save<Type extends EntityType = "normal">(Program: Program<EntityState, Type>): Promise<Program<"saved", Type>>;
    delete(id: number): Promise<void>;
    count(options: ProgramsFindManyOptions): Promise<number>;
}
