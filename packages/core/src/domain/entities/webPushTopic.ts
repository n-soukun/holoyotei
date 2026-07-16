import { Entity, EntityType } from "./base.js";
import { CreateWebPushTopicDTO, CreateSavedWebPushTopicDTO } from "../dto/webPushTopic.js";
import { CreateSavedEntityDTO } from "../dto/base.js";

export class WebPushTopic<T extends EntityType = "unsaved"> extends Entity<T> {
    readonly topic: string;

    constructor(data: CreateWebPushTopicDTO<T>) {
        super(data);
        this.topic = data.topic;
    }

    save(data: CreateSavedEntityDTO): WebPushTopic<"saved"> {
        const dto: CreateSavedWebPushTopicDTO = {
            ...this,
            id: data.id,
            createdAt: data.createdAt,
            updatedAt: data.updatedAt,
        };
        return new WebPushTopic<"saved">(dto);
    }

    update(data: Partial<CreateWebPushTopicDTO<T>>): WebPushTopic<T> {
        const merged = { ...this, ...data } as CreateWebPushTopicDTO<T>;
        return new WebPushTopic<T>(merged);
    }

    copy(): WebPushTopic<T> {
        const data = { ...this } as CreateWebPushTopicDTO<T>;
        return new WebPushTopic<T>(data);
    }
}
