import { BaseEntity, type EntityState, type SaveEntityDTO } from "../base/Entity";
import type { AnyCreateProgramDTO, CreateProgramDTO } from "../dtos/program/CreateProgramDTO";
import type { UpdateProgramDTO } from "../dtos/program/UpdateProgramDTO";
import type { ProgramStatus } from "../enums/program/ProgramStatus";
import { StreamingPlatform } from "../enums/program/StreamingPlatform";
import { YouTubeVideoDescription, type IYouTubeVideoDescription } from "../valueObjects/YouTubeVideoDescription";
import { Talent } from "./Talent";

export class Program<Saved extends EntityState = EntityState> extends BaseEntity<Saved> {
    videoId: string;
    title: string;
    description: IYouTubeVideoDescription;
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
    talent: Talent | null;
    colaboTalents: Talent[] | null;

    constructor(program: CreateProgramDTO<Saved>) {
        super(program);
        this.videoId = program.videoId;
        this.title = program.title;
        this.description = new YouTubeVideoDescription(program.description);
        this.url = program.url;
        this.thumbnail = program.thumbnail;
        this.status = program.status;
        this.platform = program.platform;
        this.scheduledStartTime = program.scheduledStartTime;
        this.scheduledEndTime = program.scheduledEndTime;
        this.actualStartTime = program.actualStartTime;
        this.actualEndTime = program.actualEndTime;
        this.concurrentViewers = program.concurrentViewers;
        this.viewCount = program.viewCount;
        this.duration = program.duration;
        this.talentId = program.talentId;
        this.talent = program.talent ?? null;
        this.colaboTalents = program.colaboTalents ?? null;
    }

    update(data: Partial<UpdateProgramDTO>): Program<Saved> {
        const createData: CreateProgramDTO<Saved> = {
            ...this.getCreateData(),
            ...data,
        };

        //ステータスのチェック
        if (createData.status < this.status) {
            throw new Error("New status value must be bigger than the current status");
        }

        return new Program(createData);
    }

    save(data: SaveEntityDTO<Saved>): Program<"saved"> {
        if (!this.isSaved() && !("id" in data && "createdAt" in data)) {
            throw new Error("id and createdAt are required to save the entity");
        }

        return new Program({
            ...this.getCreateData(),
            ...data,
        } as CreateProgramDTO<"saved">);
    }

    isSaved(): this is Program<"saved"> {
        return this.id !== null;
    }

    private getCreateData(): CreateProgramDTO<Saved> {
        let createData: AnyCreateProgramDTO = {
            videoId: this.videoId,
            title: this.title,
            description: this.description.value,
            url: this.url,
            thumbnail: this.thumbnail,
            status: this.status,
            platform: this.platform,
            scheduledStartTime: this.scheduledStartTime,
            scheduledEndTime: this.scheduledEndTime,
            actualStartTime: this.actualStartTime,
            actualEndTime: this.actualEndTime,
            concurrentViewers: this.concurrentViewers,
            viewCount: this.viewCount,
            duration: this.duration,
            talentId: this.talentId,
            talent: this.talent,
            colaboTalents: this.colaboTalents,
        };

        if (this.isSaved()) {
            createData = {
                ...createData,
                id: this.id,
                createdAt: this.createdAt,
                updatedAt: this.updatedAt,
            };
        }

        return createData as CreateProgramDTO<Saved>;
    }
}
