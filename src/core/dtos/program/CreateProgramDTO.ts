import type { CreateEntityDTO, EntityState, EntityType } from "../../base/Entity";
import { Talent } from "../../entities/Talent";
import type { ProgramStatus } from "../../enums/program/ProgramStatus";
import { StreamingPlatform } from "../../enums/program/StreamingPlatform";

type CreateNormalProgramDTO = {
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

type CreateRelationProgramDTO = {
    talent: Talent;
    colaboTalents: Talent[];
};

export type CreateProgramDTO<
    Saved extends EntityState = EntityState,
    Type extends EntityType = EntityType
> = Type extends "normal"
    ? CreateEntityDTO<Saved> & CreateNormalProgramDTO
    : Type extends "relation"
    ? CreateEntityDTO<Saved> & CreateNormalProgramDTO & CreateRelationProgramDTO
    : never;

export type AnyCreateProgramDTO =
    | CreateProgramDTO<"saved", "normal">
    | CreateProgramDTO<"unsaved", "normal">
    | CreateProgramDTO<"saved", "relation">
    | CreateProgramDTO<"unsaved", "relation">;
