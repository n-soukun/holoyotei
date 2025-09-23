import type { CreateEntityDTO, EntityState } from "../../base/Entity";
import { Talent } from "../../entities/Talent";
import type { ProgramStatus } from "../../enums/program/ProgramStatus";
import { StreamingPlatform } from "../../enums/program/StreamingPlatform";

export type CreateProgramDTO<Saved extends EntityState = EntityState> = CreateEntityDTO<Saved> & {
    videoId: string;
    title: string;
    description: string;
    url: string;
    thumbnail: string;
    status: ProgramStatus;
    platform: StreamingPlatform;
    scheduledStartTime: Date;
    scheduledEndTime: Date | null;
    actualStartTime: Date | null;
    actualEndTime: Date | null;
    concurrentViewers: number | null;
    viewCount: number | null;
    duration: number | null;
    talentId: number | null;
    talent?: Talent | null;
    colaboTalents?: Talent[] | null;
};

export type AnyCreateProgramDTO = CreateProgramDTO<any>;
