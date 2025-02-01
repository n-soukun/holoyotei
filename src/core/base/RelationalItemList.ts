import { BaseEntity } from "./Entity";

export class RelationalItemList<T extends BaseEntity> {
    public items: T[];
    private currentItems: number[] = [];
    constructor(item: T[]) {
        this.items = item;
        this.historyReset();
    }

    getChanged(): { create: T[]; connect: number[]; disconnect: number[] } {
        const create = this.items.filter((item) => !item.isSaved());
        const connect = this.items
            .filter((item) => item.isSaved() && !this.currentItems.includes(item.id))
            .map((item) => item.id) as number[];
        const disconnect = this.currentItems.filter((id) => !this.items.map((item) => item.id).includes(id));
        return { create, connect, disconnect };
    }

    historyReset() {
        const currentItems = this.items.map((item) => item.id).filter((id) => id !== null);
        this.currentItems = currentItems;
    }
}
