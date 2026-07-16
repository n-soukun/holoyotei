import { Entity, EntityType } from "./base.js";
import { CreateTalentGroupDTO, CreateSavedTalentGroupDTO } from "../dto/talentGroup.js";
import { CreateSavedEntityDTO } from "../dto/base.js";

export class TalentGroup<T extends EntityType = "unsaved"> extends Entity<T> {
    readonly name: string;
    readonly icon: string;

    constructor(data: CreateTalentGroupDTO<T>) {
        super(data);
        this.name = data.name;
        this.icon = data.icon;
    }

    save(data: CreateSavedEntityDTO): TalentGroup<"saved"> {
        const dto: CreateSavedTalentGroupDTO = {
            ...this,
            id: data.id,
            createdAt: data.createdAt,
            updatedAt: data.updatedAt,
        };
        return new TalentGroup<"saved">(dto);
    }

    update(data: Partial<CreateTalentGroupDTO<T>>): TalentGroup<T> {
        const merged = { ...this, ...data } as CreateTalentGroupDTO<T>;
        return new TalentGroup<T>(merged);
    }

    copy(): TalentGroup<T> {
        const data = { ...this } as CreateTalentGroupDTO<T>;
        return new TalentGroup<T>(data);
    }
}
