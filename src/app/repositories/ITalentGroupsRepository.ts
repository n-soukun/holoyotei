import { EntityType } from "@/core/base/Entity";
import type { TalentGroup } from "@/core/entities/TalentGroup";

export interface TalentGroupsFindManyOptions {
    cursor?: number;
    take?: number;
    skip?: number;
}

export interface ITalentGroupsRepository {
    findById<Type extends EntityType = "normal">(id: number, type?: Type): Promise<TalentGroup<"saved", Type> | null>;
    findMany<Type extends EntityType = "normal">(
        option: TalentGroupsFindManyOptions,
        type?: Type
    ): Promise<TalentGroup<"saved", Type>[]>;
    save<Type extends EntityType = "normal">(Talent: TalentGroup<any, Type>): Promise<TalentGroup<"saved", Type>>;
    delete(id: number): Promise<void>;
}
