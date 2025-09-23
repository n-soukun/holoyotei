import { BaseEntity, type EntityState, type SaveEntityDTO } from "../base/Entity";
import { AnyCreateTalentGroupDTO, CreateTalentGroupDTO } from "../dtos/talentGroup/CreateTalentGroupDTO";
import { UpdateTalentGroupDTO } from "../dtos/talentGroup/UpdateTalentGroupDTO";
import { Talent } from "./Talent";

export class TalentGroup<Saved extends EntityState = EntityState> extends BaseEntity<Saved> {
    name: string;
    icon: string;
    talents: Talent[] | null;

    constructor(talentGroup: CreateTalentGroupDTO<Saved>) {
        super(talentGroup);
        this.name = talentGroup.name;
        this.icon = talentGroup.icon;
        this.talents = talentGroup.talents ?? null;
    }

    update(data: Partial<UpdateTalentGroupDTO>): TalentGroup<Saved> {
        return new TalentGroup({
            ...this.getCreateData(),
            ...data,
        });
    }

    save(data: SaveEntityDTO<Saved>): TalentGroup<"saved"> {
        if (!this.isSaved() && !("id" in data && "createdAt" in data)) {
            throw new Error("id and createdAt are required to save the entity");
        }

        return new TalentGroup({
            ...this.getCreateData(),
            ...data,
        } as CreateTalentGroupDTO<"saved">);
    }

    isSaved(): this is TalentGroup<"saved"> {
        return this.id !== null;
    }

    private getCreateData(): CreateTalentGroupDTO<Saved> {
        let createData: AnyCreateTalentGroupDTO = {
            name: this.name,
            icon: this.icon,
            talents: this.talents,
        };

        if (this.isSaved()) {
            createData = {
                ...createData,
                id: this.id,
                createdAt: this.createdAt,
                updatedAt: this.updatedAt,
            };
        }

        return createData as CreateTalentGroupDTO<Saved>;
    }
}
