import { Entity, EntityType } from "./base.js";
import { UpdateTalentDTO, CreateTalentDTO } from "../dto/talent.js";
import { CreateSavedEntityDTO } from "../dto/base.js";

export class Talent<T extends EntityType = "unsaved"> extends Entity<T> {
    readonly nameJp: string;
    readonly nameEn: string;
    readonly birthday: Date;
    readonly debut: Date;
    readonly icon: string;
    readonly banner?: string | null;
    readonly youtubeChannelUrl?: string | null;
    readonly youtubeSubscribers?: number;
    readonly isGraduated?: boolean;
    readonly isGroup?: boolean;

    constructor(data: CreateTalentDTO<T>) {
        super(data);
        this.nameJp = data.nameJp;
        this.nameEn = data.nameEn;
        this.birthday = new Date(data.birthday);
        this.debut = new Date(data.debut);
        this.icon = data.icon;
        this.banner = data.banner ?? null;
        this.youtubeChannelUrl = data.youtubeChannelUrl ?? null;
        this.youtubeSubscribers = data.youtubeSubscribers ?? 0;
        this.isGraduated = data.isGraduated ?? false;
        this.isGroup = data.isGroup ?? false;
    }

    save(data: CreateSavedEntityDTO): Talent<"saved"> {
        const dto = {
            ...this,
            id: data.id,
            createdAt: data.createdAt,
            updatedAt: data.updatedAt,
        };
        return new Talent<"saved">(dto);
    }

    update(data: UpdateTalentDTO): Talent<T> {
        const merged = { ...this, ...data } as CreateTalentDTO<T>;
        return new Talent<any>(merged) as Talent<T>;
    }

    copy(): Talent<T> {
        const data = { ...this } as CreateTalentDTO<T>;
        return new Talent<T>(data);
    }
}
