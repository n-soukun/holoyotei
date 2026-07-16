import { CreateSavedEntityDTO } from "../dto/base.js";

export type EntityType = "unsaved" | "saved";

export abstract class Entity<T extends EntityType> {
    public readonly __entityType: T;

    public readonly id: T extends "saved" ? string : undefined;
    public readonly createdAt: T extends "saved" ? Date : undefined;
    public readonly updatedAt: T extends "saved" ? Date : undefined;

    protected constructor(data: T extends "saved" ? CreateSavedEntityDTO : {}) {
        this.id = ("id" in data ? data.id : undefined) as T extends "saved" ? string : undefined;
        this.createdAt = ("createdAt" in data ? data.createdAt : undefined) as T extends "saved" ? Date : undefined;
        this.updatedAt = ("updatedAt" in data ? data.updatedAt : undefined) as T extends "saved" ? Date : undefined;
        this.__entityType = (this.id ? "saved" : "unsaved") as T;
    }

    abstract save(data: CreateSavedEntityDTO): Entity<"saved">;

    abstract update(data: Partial<Record<string, unknown>>): Entity<T>;

    abstract copy(): Entity<T>;
}
