import { Entity, EntityType } from "./base.js";
import { CreateUserDTO, CreateSavedUserDTO, UpdateUserDTO } from "../dto/user.js";
import { CreateSavedEntityDTO } from "../dto/base.js";

export class User<T extends EntityType = "unsaved"> extends Entity<T> {
    readonly email: string;
    readonly name?: string | null;
    readonly icon?: string | null;
    readonly locale?: string | null;
    readonly theme?: string | null;
    readonly notificationGerira?: boolean;
    readonly notificationGeriraMode?: string;
    readonly notificationMyoshiStartProgram?: boolean;
    readonly notificationMyoshiCreateProgram?: boolean;

    constructor(data: CreateUserDTO<T>) {
        super(data);
        this.email = data.email;
        this.name = data.name ?? null;
        this.icon = data.icon ?? null;
        this.locale = data.locale ?? null;
        this.theme = data.theme ?? null;
        this.notificationGerira = data.notificationGerira ?? true;
        this.notificationGeriraMode = data.notificationGeriraMode ?? "all";
        this.notificationMyoshiStartProgram = data.notificationMyoshiStartProgram ?? true;
        this.notificationMyoshiCreateProgram = data.notificationMyoshiCreateProgram ?? false;
    }

    save(data: CreateSavedEntityDTO): User<"saved"> {
        const dto: CreateSavedUserDTO = {
            ...this,
            id: data.id,
            createdAt: data.createdAt,
            updatedAt: data.updatedAt,
        };
        return new User<"saved">(dto);
    }

    update(data: UpdateUserDTO): User<T> {
        const merged = { ...this, ...data } as CreateUserDTO<T>;
        return new User<T>(merged);
    }

    copy(): User<T> {
        const data = { ...this } as CreateUserDTO<T>;
        return new User<T>(data);
    }
}
