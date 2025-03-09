import { EntityType } from "@/core/base/Entity";
import type { Talent } from "@/core/entities/Talent";
import { ProgramsFindManyOptions } from "./IProgramsRepository";

export interface TalentsFindManyOptions {
    id?: number | number[];
    cursor?: number;
    take?: number;
    skip?: number;
    isGroup?: boolean;
    isGraduated?: boolean;
    order?: "asc" | "desc";
    orderBy?: "youtubeSubscribers";
    updatedAt?: {
        gt?: Date;
        gte?: Date;
        lt?: Date;
        lte?: Date;
    };
    excludeIds?: number[];
    programs?: ProgramsFindManyOptions;
    colaboPrograms?: ProgramsFindManyOptions;
}

export interface ITalentsRepository {
    findById<Type extends EntityType = "normal">(id: number, type?: Type): Promise<Talent<"saved", Type> | null>;
    findMany<Type extends EntityType = "normal">(
        option: TalentsFindManyOptions,
        type?: Type
    ): Promise<Talent<"saved", Type>[]>;
    save<Type extends EntityType = "normal">(Talent: Talent<any, Type>): Promise<Talent<"saved", Type>>;
    delete(id: number): Promise<void>;
}
