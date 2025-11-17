import { Prisma } from "@holoyotei/db";
import { prisma } from "../lib/prisma.js";
import { NoticeEventName, sendNoticeService } from "./sendNotice.js";

export async function createProgram(
    createData: Prisma.ProgramCreateInput,
    updateData: Prisma.ProgramUpdateInput,
    log: (message: string) => void
) {
    // 前のデータを取得してからDBに保存
    const [oldProgram, newProgram] = await prisma.$transaction([
        prisma.program.findUnique({
            where: {
                platform_videoId: {
                    platform: createData.platform,
                    videoId: createData.videoId,
                },
            },
            select: {
                status: true,
            },
        }),
        prisma.program.upsert({
            where: {
                platform_videoId: {
                    platform: createData.platform,
                    videoId: createData.videoId,
                },
            },
            create: createData,
            update: updateData,
            include: {
                talent: true,
            },
        }),
    ]);

    if (newProgram.talent === null) {
        throw new Error("タレント情報が見つかりませんでした。");
    }

    //-- トピックの作成 --//
    if (!oldProgram) {
        const topicName = `program-${newProgram.platform}_${newProgram.id}`;
        await prisma.webPushTopic.create({
            data: {
                topic: topicName,
                program: {
                    connect: { id: newProgram.id },
                },
            },
        });
        log(`[INFO] トピックを作成しました: ${topicName}`);
    }

    //-- 通知送信処理 --//
    if (!oldProgram && newProgram.status === 0) {
        log(`[INFO] 配信予約の通知を送信します: ${newProgram.title}`);
        await sendNoticeService(NoticeEventName.ProgramCreate, newProgram, newProgram.talent);
    } else if ((!oldProgram || oldProgram?.status === 0) && newProgram.status === 1) {
        log(`[INFO] 配信開始の通知を送信します: ${newProgram.title}`);

        // 作成時刻と配信予定時刻の差が15分以内の場合はゲリラ配信として扱う
        const isGuerrilla =
            Math.abs(newProgram.scheduledStartTime.getTime() - newProgram.createdAt.getTime()) <= 15 * 60 * 1000;
        if (isGuerrilla) {
            log(`[INFO] ゲリラ配信として扱います: ${newProgram.title}`);
            await sendNoticeService(NoticeEventName.GuerrillaProgramStart, newProgram, newProgram.talent);
        } else {
            await sendNoticeService(NoticeEventName.ProgramStart, newProgram, newProgram.talent);
        }
    }
}

export async function updateProgram(
    where: {
        platform: string;
        videoId: string;
    },
    data: Prisma.ProgramUpdateInput,
    log: (message: string) => void
) {
    const updatedProgram = await prisma.program.update({
        where: {
            platform_videoId: {
                platform: where.platform,
                videoId: where.videoId,
            },
        },
        data,
        include: {
            talent: true,
        },
    });
    if (updatedProgram.talent === null) {
        throw new Error("タレント情報が見つかりませんでした。");
    }
    log(`[INFO] 番組情報を更新しました: ${updatedProgram.title}`);
}
