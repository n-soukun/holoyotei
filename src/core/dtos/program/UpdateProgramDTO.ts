import { EntityType } from "../../base/Entity";
import { Talent } from "../../entities/Talent";
import type { ProgramStatus } from "../../enums/program/ProgramStatus";
import { StreamingPlatform } from "../../enums/program/StreamingPlatform";

export type UpdateNormalProgramDTO = {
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
};

export type UpdateRelationProgramDTO = {
    talent: Talent;
    colaboTalents: Talent[];
};

export type UpdateProgramDTO<Type extends EntityType = EntityType> = Type extends "normal"
    ? UpdateNormalProgramDTO
    : Type extends "relation"
    ? UpdateNormalProgramDTO & UpdateRelationProgramDTO
    : never;
