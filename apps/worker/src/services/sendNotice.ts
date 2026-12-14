import Mustache from "mustache";
import { sendNotificationsQueue } from "../queues/sendNotifications.js";
import type { Program, Talent } from "@holoyotei/db";
import { programTopicName, talentTopicName } from "./shared.js";

export enum NoticeEventName {
    ProgramStart = "start",
    ProgramCreate = "create",
    GuerrillaProgramStart = "start_guerrilla",
}

const NoticeMessageTemplates: Record<
    NoticeEventName,
    { jaTitle: string; enTitle: string; jaBody: string; enBody: string }
> = {
    [NoticeEventName.ProgramStart]: {
        jaTitle: "{{talentName}}さんが配信を開始しました",
        enTitle: "{{talentName}} started streaming",
        jaBody: "{{programTitle}}",
        enBody: "{{programTitle}}",
    },
    [NoticeEventName.ProgramCreate]: {
        jaTitle: "{{talentName}}さんが配信を予約しました",
        enTitle: "{{talentName}} reserved streaming",
        jaBody: "{{programTitle}}",
        enBody: "{{programTitle}}",
    },
    [NoticeEventName.GuerrillaProgramStart]: {
        jaTitle: "{{talentName}}さんがゲリラ配信を開始しました",
        enTitle: "{{talentName}} started guerrilla streaming",
        jaBody: "{{programTitle}}",
        enBody: "{{programTitle}}",
    },
};

export async function sendNoticeService(event: NoticeEventName, program: Program, talent: Talent): Promise<void> {
    const topicIdList: string[] = [programTopicName(program), talentTopicName(talent.id)];

    const templates = NoticeMessageTemplates[event];
    const jaTitle = Mustache.render(templates.jaTitle, { talentName: talent.nameJp, programTitle: program.title });
    const enTitle = Mustache.render(templates.enTitle, { talentName: talent.nameEn, programTitle: program.title });
    const jaBody = Mustache.render(templates.jaBody, { talentName: talent.nameJp, programTitle: program.title });
    const enBody = Mustache.render(templates.enBody, { talentName: talent.nameEn, programTitle: program.title });
    const message = {
        title: {
            ja: jaTitle,
            en: enTitle,
        },
        body: {
            ja: jaBody,
            en: enBody,
        },
        icon: talent.icon,
        url: program.url,
    };
    await sendNotificationsQueue.add("sendNotice", {
        topicIdList,
        isGuerrilla: event === NoticeEventName.GuerrillaProgramStart,
        eventName: event === NoticeEventName.GuerrillaProgramStart ? "start" : event,
        message,
    });
}
