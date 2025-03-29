import { BaseEntity } from "@/core/base/Entity";

export type Prettify<T> = {
    [K in keyof T]: T[K];
} & {};

export interface RelationalCreateQuery<T> {
    create: T[];
    connect: { id: number }[];
}

export interface RelationalUpdateQuery<T> extends RelationalCreateQuery<T> {
    disconnect: { id: number }[];
}

export type OneRelationalCreateQuery<T> = { connect: { id: number } } | { create: T };

export type OneRelationalUpdateQuery<T> = OneRelationalCreateQuery<T> | { disconnect: true };

export function toOneRelationalRequireQuery<T extends BaseEntity, U>(
    item: T | null | undefined,
    cf: (i: T) => U
): OneRelationalCreateQuery<U> | undefined {
    if (!item) return undefined;
    if (item.isSaved()) {
        return { connect: { id: item.id } };
    } else {
        return { create: cf(item) };
    }
}

export function toOneRelationalOptionalQuery<T extends BaseEntity, U>(
    item: T | null | undefined,
    cf: (i: T) => U
): OneRelationalUpdateQuery<U> {
    if (!item) {
        return { disconnect: true };
    } else if (!item.isSaved()) {
        return { create: cf(item) };
    } else {
        return { connect: { id: item.id } };
    }
}

export function toRelationalRequireQuery<T extends BaseEntity, U>(
    list: T[],
    cf: (i: T) => U
): RelationalCreateQuery<U> {
    return {
        create: list.filter((item) => !item.isSaved()).map((item) => cf(item)),
        connect: list.filter((item) => item.isSaved()).map((item) => ({ id: item.id })),
    };
}

export function toRelationalOptionalQuery<T extends { id: number }, U extends BaseEntity, V>(
    oldList: T[],
    newList: U[],
    cf: (i: U) => V
): RelationalUpdateQuery<V> {
    return {
        create: newList.filter((item) => !item.isSaved()).map((item) => cf(item)),
        connect: newList
            .filter((item) => item.isSaved())
            .filter((item) => !oldList.some((old) => old.id === item.id))
            .map((c) => ({ id: c.id })),
        disconnect: oldList.filter((c) => !newList.some((newC) => newC.id === c.id)).map((c) => ({ id: c.id })),
    };
}
