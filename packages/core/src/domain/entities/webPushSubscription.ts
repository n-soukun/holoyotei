import { Entity, EntityType } from "./base.js";
import { CreateWebPushSubscriptionDTO, CreateSavedWebPushSubscriptionDTO } from "../dto/webPushSubscription.js";
import { CreateSavedEntityDTO } from "../dto/base.js";

export class WebPushSubscription<T extends EntityType = "unsaved"> extends Entity<T> {
    readonly endpoint: string;
    readonly p256dh: string;
    readonly auth: string;
    readonly userId: string;

    constructor(data: CreateWebPushSubscriptionDTO<T>) {
        super(data);
        this.endpoint = data.endpoint;
        this.p256dh = data.p256dh;
        this.auth = data.auth;
        this.userId = data.userId;
    }

    save(data: CreateSavedEntityDTO): WebPushSubscription<"saved"> {
        const dto: CreateSavedWebPushSubscriptionDTO = {
            ...this,
            id: data.id,
            createdAt: data.createdAt,
            updatedAt: data.updatedAt,
        };
        return new WebPushSubscription<"saved">(dto);
    }

    update(data: Partial<CreateWebPushSubscriptionDTO<T>>): WebPushSubscription<T> {
        const merged = { ...this, ...data } as CreateWebPushSubscriptionDTO<T>;
        return new WebPushSubscription<T>(merged);
    }

    copy(): WebPushSubscription<T> {
        const data = { ...this } as CreateWebPushSubscriptionDTO<T>;
        return new WebPushSubscription<T>(data);
    }
}
