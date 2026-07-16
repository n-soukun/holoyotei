import { EntityType } from "../entities/base.js";
import { ProgramStatus } from "../enum/programStatus.js";
import { CreateSavedEntityDTO } from "./base.js";

export type CreateUnsavedProgramDTO = {
    videoId: string;
    title: string;
    description: string;
    url: string;
    thumbnail: string;
    status: ProgramStatus;
    platform: string;
    scheduledStartTime: Date;
    scheduledEndTime?: Date | null;
    actualStartTime?: Date | null;
    actualEndTime?: Date | null;
    concurrentViewers?: number | null;
    viewCount?: number | null;
    duration?: number | null;
    isEmbeddable?: boolean;
    talentId?: number | null;
};

export type CreateSavedProgramDTO = CreateUnsavedProgramDTO & CreateSavedEntityDTO;

export type CreateProgramDTO<T extends EntityType = EntityType> = T extends "saved"
    ? CreateSavedProgramDTO
    : CreateUnsavedProgramDTO;

export type UpdateProgramDTO = Partial<CreateUnsavedProgramDTO>;
