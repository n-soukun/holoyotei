export type Pretty<T> = {
    [K in keyof T]: T[K];
} & {};

export type NonUndefined<T> = {
    [K in keyof T as T[K] extends undefined ? never : K]: T[K];
};

export type EntityState = "unsaved" | "saved";
export type EntityType = "normal" | "relation";

export type SavedReducer<T extends EntityState, U, V> = T extends "saved" ? U : V;
export type EntityTypeReducer<T extends EntityType, U, V> = T extends "relation" ? U : V;

export type SaveEntityDTO<T extends EntityState = EntityState> = T extends "unsaved"
    ? {
          id: number;
          createdAt: Date;
          updatedAt: Date;
      }
    : T extends "saved"
    ? {
          updatedAt: Date;
      }
    : never;

export type CreateEntityDTO<T extends EntityState = EntityState> = T extends "unsaved"
    ? {}
    : T extends "saved"
    ? CreateSavedEntityDTO
    : never;

export interface CreateSavedEntityDTO {
    id: number;
    createdAt: Date;
    updatedAt: Date;
}

export type AnyCreateEntityDTO = NonUndefined<CreateEntityDTO<"unsaved">> | CreateEntityDTO<"saved">;

export interface IBaseEntity<T extends EntityState = EntityState> {
    readonly id: SavedReducer<T, number, null>;
    readonly createdAt: SavedReducer<T, Date, null>;
    readonly updatedAt: SavedReducer<T, Date, null>;
    isSaved(): this is IBaseEntity<"saved">;
}

export class BaseEntity<T extends EntityState = EntityState> implements IBaseEntity<T> {
    public readonly id: SavedReducer<T, number, null>;
    public readonly createdAt: SavedReducer<T, Date, null>;
    public readonly updatedAt: SavedReducer<T, Date, null>;

    constructor(entity: CreateEntityDTO<T>) {
        if ("id" in entity && "createdAt" in entity && "updatedAt" in entity) {
            this.id = entity.id as SavedReducer<T, number, null>;
            this.createdAt = entity.createdAt as SavedReducer<T, Date, null>;
            this.updatedAt = entity.updatedAt as SavedReducer<T, Date, null>;
        } else {
            this.id = null as SavedReducer<T, number, null>;
            this.createdAt = null as SavedReducer<T, Date, null>;
            this.updatedAt = null as SavedReducer<T, Date, null>;
        }
    }

    public isSaved(): this is IBaseEntity<"saved"> {
        return this.id !== null;
    }
}
