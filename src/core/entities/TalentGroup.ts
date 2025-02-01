import { BaseEntity, EntityType, EntityTypeReducer, type EntityState, type SaveEntityDTO } from "../base/Entity";
import { AnyCreateTalentGroupDTO, CreateTalentGroupDTO } from "../dtos/talentGroup/CreateTalentGroupDTO";
import { UpdateTalentGroupDTO } from "../dtos/talentGroup/UpdateTalentGroupDTO";
import { Talent } from "./Talent";

export class TalentGroup<
    Saved extends EntityState = EntityState,
    Type extends EntityType = EntityType
> extends BaseEntity<Saved> {
    name: string;
    icon: string;
    talents: EntityTypeReducer<Type, Talent<EntityState>[], null>;

    constructor(talentGroup: CreateTalentGroupDTO<Saved, Type>) {
        super(talentGroup);
        this.name = talentGroup.name;
        this.icon = talentGroup.icon;
        this.talents = ("talents" in talentGroup ? talentGroup.talents : null) as EntityTypeReducer<
            Type,
            Talent<EntityState, "normal">[],
            null
        >;
    }

    update(data: Partial<UpdateTalentGroupDTO<Type>>): TalentGroup<Saved, Type> {
        const createData: CreateTalentGroupDTO<Saved, Type> = {
            ...this.getCreateData(),
            ...data,
        };

        return new TalentGroup(createData);
    }

    save(data: SaveEntityDTO<Saved>): TalentGroup<"saved", Type> {
        if (!this.isSaved() && !("id" in data && "createdAt" in data)) {
            throw new Error("id and createdAt are required to save the entity");
        }

        return new TalentGroup({
            ...this.getCreateData(),
            ...data,
        } as CreateTalentGroupDTO<"saved", Type>);
    }

    isSaved(): this is TalentGroup<"saved"> {
        return this.id !== null;
    }

    isRelational(): this is TalentGroup<Saved, "relation"> {
        return this.talents !== null;
    }

    private getCreateData(): CreateTalentGroupDTO<Saved, Type> {
        let createData: AnyCreateTalentGroupDTO = {
            name: this.name,
            icon: this.icon,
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
                talents: this.talents,
            };
        }

        return createData as CreateTalentGroupDTO<Saved, Type>;
    }
}
