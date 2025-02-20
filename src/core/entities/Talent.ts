import { BaseEntity, EntityType, EntityTypeReducer, type EntityState, type SaveEntityDTO } from "../base/Entity";
import type { AnyCreateTalentDTO, CreateTalentDTO } from "../dtos/talent/CreateTalentDTO";
import type { UpdateTalentDTO } from "../dtos/talent/UpdateTalentDTO";
import { Program } from "./Program";
import { TalentGroup } from "./TalentGroup";
import { YouTubeChannel } from "./YouTubeChannel";

export class Talent<
    Saved extends EntityState = EntityState,
    Type extends EntityType = EntityType
> extends BaseEntity<Saved> {
    nameJp: string;
    nameEn: string;
    icon: string;
    birthday: Date;
    debut: Date;
    youtubeSubscribers: number;
    isGraduated: boolean;
    isGroup: boolean;
    ytChannels: EntityTypeReducer<Type, YouTubeChannel<EntityState>[], null>;
    programs: EntityTypeReducer<Type, Program<EntityState, "normal">[], null>;
    colaboPrograms: EntityTypeReducer<Type, Program<EntityState, "normal">[], null>;
    talentGroups: EntityTypeReducer<Type, TalentGroup<EntityState>[], null>;

    constructor(talent: CreateTalentDTO<Saved, Type>) {
        super(talent);
        this.nameJp = talent.nameJp;
        this.nameEn = talent.nameEn;
        this.icon = talent.icon;
        this.birthday = talent.birthday;
        this.debut = talent.debut;
        this.youtubeSubscribers = talent.youtubeSubscribers;
        this.isGraduated = talent.isGraduated;
        this.isGroup = talent.isGroup;
        this.ytChannels = ("ytChannels" in talent ? talent.ytChannels : null) as EntityTypeReducer<
            Type,
            YouTubeChannel<EntityState>[],
            null
        >;
        this.programs = ("programs" in talent ? talent.programs : null) as EntityTypeReducer<
            Type,
            Program<EntityState, "normal">[],
            null
        >;
        this.colaboPrograms = ("colaboPrograms" in talent ? talent.colaboPrograms : null) as EntityTypeReducer<
            Type,
            Program<EntityState, "normal">[],
            null
        >;
        this.talentGroups = ("talentGroups" in talent ? talent.talentGroups : null) as EntityTypeReducer<
            Type,
            TalentGroup<EntityState>[],
            null
        >;
    }

    update(data: Partial<UpdateTalentDTO<Type>>): Talent<Saved, Type> {
        const createData: CreateTalentDTO<Saved, Type> = {
            ...this.getCreateData(),
            ...data,
        };

        return new Talent(createData);
    }

    save(data: SaveEntityDTO<Saved>): Talent<"saved", Type> {
        if (!this.isSaved() && !("id" in data && "createdAt" in data)) {
            throw new Error("id and createdAt are required to save the entity");
        }

        return new Talent({
            ...this.getCreateData(),
            ...data,
        } as CreateTalentDTO<"saved", Type>);
    }

    isSaved(): this is Talent<"saved"> {
        return this.id !== null;
    }

    isRelational(): this is Talent<Saved, "relation"> {
        return this.ytChannels !== null;
    }

    private getCreateData(): CreateTalentDTO<Saved, Type> {
        let createData: AnyCreateTalentDTO = {
            nameJp: this.nameJp,
            nameEn: this.nameEn,
            icon: this.icon,
            birthday: this.birthday,
            debut: this.debut,
            youtubeSubscribers: this.youtubeSubscribers,
            isGraduated: this.isGraduated,
            isGroup: this.isGroup,
        };

        if (this.isSaved()) {
            createData = {
                ...createData,
                id: this.id,
                createdAt: this.createdAt,
                updatedAt: this.updatedAt,
            };
        }

        if (this.isRelational()) {
            createData = {
                ...createData,
                ytChannels: this.ytChannels,
                programs: this.programs,
                colaboPrograms: this.colaboPrograms,
                talentGroups: this.talentGroups,
            };
        }

        return createData as CreateTalentDTO<Saved, Type>;
    }
}
