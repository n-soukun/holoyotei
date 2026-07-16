import { Entity, EntityType } from "./base.js";
import { CreateSavedProgramDTO, UpdateProgramDTO, CreateProgramDTO } from "../dto/program.js";
import { ProgramStatus } from "../enum/programStatus.js";
import { CreateSavedEntityDTO } from "../dto/base.js";

export class Program<T extends EntityType = "unsaved"> extends Entity<T> {
    readonly videoId: string;
    readonly title: string;
    readonly description: string;
    readonly url: string;
    readonly thumbnail: string;
    readonly status: ProgramStatus;
    readonly platform: string;
    readonly scheduledStartTime: Date;
    readonly scheduledEndTime?: Date | null;
    readonly actualStartTime?: Date | null;
    readonly actualEndTime?: Date | null;
    readonly concurrentViewers?: number | null;
    readonly viewCount?: number | null;
    readonly duration?: number | null;
    readonly isEmbeddable?: boolean;
    readonly talentId?: number | null;

    constructor(data: CreateProgramDTO<T>) {
        super(data);
        this.videoId = data.videoId;
        this.title = data.title;
        this.description = data.description;
        this.url = data.url;
        this.thumbnail = data.thumbnail;
        this.status = data.status;
        this.platform = data.platform;
        this.scheduledStartTime = new Date(data.scheduledStartTime);
        this.scheduledEndTime = data.scheduledEndTime ? new Date(data.scheduledEndTime) : null;
        this.actualStartTime = data.actualStartTime ? new Date(data.actualStartTime) : null;
        this.actualEndTime = data.actualEndTime ? new Date(data.actualEndTime) : null;
        this.concurrentViewers = data.concurrentViewers ?? null;
        this.viewCount = data.viewCount ?? null;
        this.duration = data.duration ?? null;
        this.isEmbeddable = data.isEmbeddable ?? false;
        this.talentId = data.talentId ?? null;
    }

    save(data: CreateSavedEntityDTO): Program<"saved"> {
        const dto: CreateSavedProgramDTO = {
            ...this,
            id: data.id,
            createdAt: data.createdAt,
            updatedAt: data.updatedAt,
        };
        return new Program<"saved">(dto);
    }

    update(data: UpdateProgramDTO): Program<T> {
        const merged = { ...this, ...data } as CreateProgramDTO<T>;
        return new Program<T>(merged);
    }

    copy(): Program<T> {
        const data = { ...this } as CreateProgramDTO<T>;
        return new Program<T>(data);
    }
}
