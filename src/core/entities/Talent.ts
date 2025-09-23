import { BaseEntity, type EntityState, type SaveEntityDTO } from "../base/Entity";
import type { AnyCreateTalentDTO, CreateTalentDTO } from "../dtos/talent/CreateTalentDTO";
import type { UpdateTalentDTO } from "../dtos/talent/UpdateTalentDTO";
import { Program } from "./Program";
import { TalentGroup } from "./TalentGroup";
import { YouTubeChannel } from "./YouTubeChannel";

export class Talent<Saved extends EntityState = EntityState> extends BaseEntity<Saved> {
    nameJp: string;
    nameEn: string;
    icon: string;
    birthday: Date;
    debut: Date;
    youtubeSubscribers: number;
    activeScore: number | null;
    isGraduated: boolean;
    isGroup: boolean;
    ytChannels: YouTubeChannel[] | null;
    programs: Program[] | null;
    colaboPrograms: Program[] | null;
    talentGroups: TalentGroup[] | null;

    constructor(talent: CreateTalentDTO<Saved>) {
        super(talent);
        this.nameJp = talent.nameJp;
        this.nameEn = talent.nameEn;
        this.icon = talent.icon;
        this.birthday = talent.birthday;
        this.debut = talent.debut;
        this.youtubeSubscribers = talent.youtubeSubscribers;
        this.activeScore = talent.activeScore;
        this.isGraduated = talent.isGraduated;
        this.isGroup = talent.isGroup;
        this.ytChannels = talent.ytChannels ?? null;
        this.programs = talent.programs ?? null;
        this.colaboPrograms = talent.colaboPrograms ?? null;
        this.talentGroups = talent.talentGroups ?? null;
    }

    update(data: Partial<UpdateTalentDTO>): Talent<Saved> {
        return new Talent({
            ...this.getCreateData(),
            ...data,
        });
    }

    save(data: SaveEntityDTO<Saved>): Talent<"saved"> {
        if (!this.isSaved() && !("id" in data && "createdAt" in data)) {
            throw new Error("id and createdAt are required to save the entity");
        }

        return new Talent({
            ...this.getCreateData(),
            ...data,
        } as CreateTalentDTO<"saved">);
    }

    isSaved(): this is Talent<"saved"> {
        return this.id !== null;
    }

    private getCreateData(): CreateTalentDTO<Saved> {
        let createData: AnyCreateTalentDTO = {
            nameJp: this.nameJp,
            nameEn: this.nameEn,
            icon: this.icon,
            birthday: this.birthday,
            debut: this.debut,
            youtubeSubscribers: this.youtubeSubscribers,
            activeScore: this.activeScore,
            isGraduated: this.isGraduated,
            isGroup: this.isGroup,
            ytChannels: this.ytChannels,
            programs: this.programs,
            colaboPrograms: this.colaboPrograms,
            talentGroups: this.talentGroups,
        };

        if (this.isSaved()) {
            createData = {
                ...createData,
                id: this.id,
                createdAt: this.createdAt,
                updatedAt: this.updatedAt,
            };
        }

        return createData as CreateTalentDTO<Saved>;
    }
}
