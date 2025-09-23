import type { TalentGroup } from "@/core/entities/TalentGroup";
import type { TalentsFindManyOptions } from "./ITalentsRepository";

export interface TalentGroupsRelationOptions {
    talents?: TalentsFindManyOptions | boolean;
}

export interface TalentGroupsFindByIdOptions extends TalentGroupsRelationOptions {}

export interface TalentGroupsFindManyOptions extends TalentGroupsRelationOptions {
    cursor?: number;
    take?: number;
    skip?: number;
}

export interface ITalentGroupsRepository {
    findById(id: number, option?: TalentGroupsFindByIdOptions): Promise<TalentGroup<"saved"> | null>;
    findMany(option?: TalentGroupsFindManyOptions): Promise<TalentGroup<"saved">[]>;
    save(Talent: TalentGroup): Promise<TalentGroup<"saved">>;
    delete(id: number): Promise<void>;
}
