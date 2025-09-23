import type { Talent } from "@/core/entities/Talent";
import type { ProgramsFindManyOptions } from "./IProgramsRepository";
import type { TalentGroupsFindManyOptions } from "./ITalentGroupsRepository";
import type { YTChannelsFindManyOptions } from "./IYTChannelsRepository";

export interface TalentsRelationOptions {
    ytChannels?: YTChannelsFindManyOptions | boolean;
    programs?: ProgramsFindManyOptions | boolean;
    colaboPrograms?: ProgramsFindManyOptions | boolean;
    talentGroups?: TalentGroupsFindManyOptions | boolean;
}

export interface TalentsFindByIdOptions extends TalentsRelationOptions {}

export interface TalentsFindManyOptions extends TalentsRelationOptions {
    id?: number | number[];
    cursor?: number;
    take?: number;
    skip?: number;
    isGroup?: boolean;
    isGraduated?: boolean;
    order?: "asc" | "desc";
    orderBy?: "youtubeSubscribers" | "activeScore";
    updatedAt?: {
        gt?: Date;
        gte?: Date;
        lt?: Date;
        lte?: Date;
    };
    excludeIds?: number[];
}

export interface ITalentsRepository {
    findById(id: number, option?: TalentsFindByIdOptions): Promise<Talent<"saved"> | null>;
    findMany(option?: TalentsFindManyOptions): Promise<Talent<"saved">[]>;
    save(Talent: Talent): Promise<Talent<"saved">>;
    delete(id: number): Promise<void>;
}
