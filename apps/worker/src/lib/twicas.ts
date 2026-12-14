import { TwiCasClient, type WebHookPayloadWithMovie } from "twicas-api";
import { ReceivedEventType, TwiCasWebHookReceiver } from "twicas-api/hono";
import { Logger, type ILogObj } from "tslog";

import env from "../env.js";
import { Prisma } from "@holoyotei/db";
import { createProgram, getTalentIdByChannel, updateProgram } from "../services/program.js";
import { ProgramStatus } from "../services/shared.js";

const log: Logger<ILogObj> = new Logger({ name: "twicas" });

/** TwitCasting API の日時（Unix 時刻・秒）を Date にする */
export const fromUnixSeconds = (seconds: number) => new Date(seconds * 1000);

export const twicasClient = new TwiCasClient({
    clientId: env.TWICAS_CLIENT_ID,
    clientSecret: env.TWICAS_CLIENT_SECRET,
});

export const twicasWebHookReceiver = new TwiCasWebHookReceiver(env.TWICAS_WEBHOOK_SIGNAITURE);

// 配信開始・終了の通知。イベントの処理の失敗は呼び出し元に伝わらないため、ここでログに残す
twicasWebHookReceiver.on("received", async (data) => {
    // 購読しているのは配信開始・終了のみ。それ以外（予定の通知・未知のイベント）は無視する
    if (data.type !== ReceivedEventType.known) {
        log.warn(`Ignored unknown TwitCasting webhook event: ${data.payload.event}`);
        return;
    }
    const { payload } = data;
    if (payload.event !== "livestart" && payload.event !== "liveend") return;
    try {
        await handleTwiCasLiveWebHook(payload);
    } catch (error) {
        log.error("Failed to handle TwitCasting webhook:", error);
    }
});

twicasWebHookReceiver.on("error", (error) => {
    log.error("TwitCasting webhook receiver error:", error);
});

async function handleTwiCasLiveWebHook(payload: WebHookPayloadWithMovie) {
    if (payload.event === "livestart") {
        // 配信者のチャンネルに紐付くタレントの番組にする（タレントがいなければ保存しない）
        const talentId = await getTalentIdByChannel("TwitCasting", payload.broadcaster.id);
        if (talentId === null) {
            log.warn(`No talent for TwitCasting user: ${payload.broadcaster.id}`);
            return;
        }
        const data: Prisma.ProgramCreateInput = {
            videoId: payload.movie.id,
            title: payload.movie.title,
            description: "",
            url: `https://twitcasting.tv/${payload.broadcaster.screen_id}`,
            thumbnail: payload.movie.small_thumbnail,
            status: ProgramStatus.Live,
            platform: "TwitCasting",
            scheduledStartTime: fromUnixSeconds(payload.movie.created),
            actualStartTime: fromUnixSeconds(payload.movie.created),
            concurrentViewers: payload.movie.current_view_count,
            isEmbeddable: false,
            talent: { connect: { id: talentId } },
        };
        await createProgram(data, data, (message: string) => {
            log.info(message);
        });
    } else {
        const data: Prisma.ProgramUpdateInput = {
            status: ProgramStatus.Ended,
            actualEndTime: new Date(),
            isEmbeddable: false,
        };
        await updateProgram(
            {
                platform: "TwitCasting",
                videoId: payload.movie.id,
            },
            data,
            (message: string) => {
                log.info(message);
            }
        );
    }
}
