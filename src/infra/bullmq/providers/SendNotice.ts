import { ISendNoticeProvider } from "@/app/providers/SendNotice";
import { IProgramsRepository } from "@/app/repositories/IProgramsRepository";

import { sendNotificationsQueue } from "../queues/sendNotifications";

export class SendNoticeProvider implements ISendNoticeProvider {
    constructor(private programRepo: IProgramsRepository) {}

    async sendStartProgramNotice(programId: number): Promise<void> {
        const program = await this.programRepo.findById(programId, {
            talent: true,
        });
        if (!program) {
            throw new Error("Program not found");
        }

        const topicIdList: string[] = ["program-" + program.id, "talent-" + program.talent?.id];

        const jaTitle = `${program.talent?.nameJp}さんが配信を開始しました`;
        const enTitle = `${program.talent?.nameEn} started streaming`;

        const jaBody = `${program.title}`;
        const enBody = `${program.title}`;

        const message = {
            title: {
                ja: jaTitle,
                en: enTitle,
            },
            body: {
                ja: jaBody,
                en: enBody,
            },
            icon: program.talent?.icon || "",
            url: program.url,
        };

        await sendNotificationsQueue.add("sendNotice", {
            topicIdList,
            isGuerrilla: false,
            eventName: "start",
            message,
        });
    }

    async sendStartGuerrillaProgramNotice(programId: number): Promise<void> {
        const program = await this.programRepo.findById(programId, {
            talent: true,
        });
        if (!program) {
            throw new Error("Program not found");
        }

        const topicIdList: string[] = ["program-" + program.id, "talent-" + program.talent?.id];

        const jaTitle = `${program.talent?.nameJp}さんがゲリラ配信を開始しました`;
        const enTitle = `${program.talent?.nameEn} started guerrilla streaming`;

        const jaBody = `${program.title}`;
        const enBody = `${program.title}`;

        const message = {
            title: {
                ja: jaTitle,
                en: enTitle,
            },
            body: {
                ja: jaBody,
                en: enBody,
            },
            icon: program.talent?.icon || "",
            url: program.url,
        };

        await sendNotificationsQueue.add("sendNotice", {
            topicIdList,
            isGuerrilla: true,
            eventName: "start",
            message,
        });
    }

    async sendCreateProgramNotice(programId: number): Promise<void> {
        const program = await this.programRepo.findById(programId, {
            talent: true,
        });
        if (!program) {
            throw new Error("Program not found");
        }

        const topicIdList: string[] = ["program-" + program.id, "talent-" + program.talent?.id];

        const jaTitle = `${program.talent?.nameJp}さんが配信を予約しました`;
        const enTitle = `${program.talent?.nameEn} reserved streaming`;

        const jaBody = `${program.title}`;
        const enBody = `${program.title}`;

        const message = {
            title: {
                ja: jaTitle,
                en: enTitle,
            },
            body: {
                ja: jaBody,
                en: enBody,
            },
            icon: program.talent?.icon || "",
            url: program.url,
        };

        await sendNotificationsQueue.add("sendNotice", {
            topicIdList,
            isGuerrilla: false,
            eventName: "create",
            message,
        });
    }
}
