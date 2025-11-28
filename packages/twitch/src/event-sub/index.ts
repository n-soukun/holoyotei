import crypto from "crypto";
import { Emitter } from "strict-event-emitter";
import { type Request, type Response } from "express";
import z from "zod";

// 通知リクエストのヘッダー
const TWITCH_MESSAGE_ID = "twitch-eventsub-message-id";
const TWITCH_MESSAGE_TIMESTAMP = "twitch-eventsub-message-timestamp";
const TWITCH_MESSAGE_SIGNATURE = "twitch-eventsub-message-signature";
const MESSAGE_TYPE = "twitch-eventsub-message-type";

// 通知メッセージの種類
const MESSAGE_TYPE_VERIFICATION = "webhook_callback_verification";
const MESSAGE_TYPE_NOTIFICATION = "notification";
const MESSAGE_TYPE_REVOCATION = "revocation";

// メッセージから作成したHMACの前にこの文字列を付ける
const HMAC_PREFIX = "sha256=";

// https://dev.twitch.tv/docs/eventsub/eventsub-reference/#subscription
export const SubscriptionScheme = z.looseObject({
    id: z.string(),
    type: z.string(),
    version: z.string(),
    status: z.string(),
    cost: z.number(),
    condition: z.record(z.any(), z.any()),
    created_at: z.string(),
});

export const StreamOnlineWebhookScheme = z.looseObject({
    subscription: SubscriptionScheme,
    event: z.object({
        // https://dev.twitch.tv/docs/eventsub/eventsub-reference/#stream-online-event
        id: z.string(),
        broadcaster_user_id: z.string(),
        broadcaster_user_login: z.string(),
        broadcaster_user_name: z.string(),
        type: z.enum(["live", "playlist", "watch_party", "premiere", "rerun"]),
        started_at: z.string(),
    }),
});

export const StreamOfflineWebhookScheme = z.looseObject({
    subscription: SubscriptionScheme,
    event: z.object({
        // https://dev.twitch.tv/docs/eventsub/eventsub-reference/#stream-offline-event
        broadcaster_user_id: z.string(),
        broadcaster_user_login: z.string(),
        broadcaster_user_name: z.string(),
    }),
});

export type TwitchEventSubEvents = {
    streamOnline: [data: z.infer<typeof StreamOnlineWebhookScheme>];
    streamOffline: [data: z.infer<typeof StreamOfflineWebhookScheme>];
};

export class TwitchEventSub extends Emitter<TwitchEventSubEvents> {
    async handler(req: Request, res: Response): Promise<void> {
        const secret = this.getSecret();
        const message = await this.getHmacMessage(req);
        const hmac = HMAC_PREFIX + this.getHmac(secret, message); // 比較する署名

        const twitchMessageSignature = req.header(TWITCH_MESSAGE_SIGNATURE);

        if (twitchMessageSignature && true === this.verifyMessage(hmac, twitchMessageSignature)) {
            console.log("signatures match");

            // ボディからJSONオブジェクトを取得し、メッセージを処理できるようにする
            const notification = req.body;

            if (MESSAGE_TYPE_NOTIFICATION === req.header(MESSAGE_TYPE)) {
                if (notification.subscription.type === "stream.online") {
                    this.emit("streamOnline", StreamOnlineWebhookScheme.parse(notification));
                } else if (notification.subscription.type === "stream.offline") {
                    this.emit("streamOffline", StreamOfflineWebhookScheme.parse(notification));
                }

                console.log(`Event type: ${notification.subscription.type}`);
                console.log(JSON.stringify(notification.event, null, 4));

                res.sendStatus(204);
            } else if (MESSAGE_TYPE_VERIFICATION === req.header(MESSAGE_TYPE)) {
                res.set("Content-Type", "text/plain").status(200).send(notification.challenge);
            } else if (MESSAGE_TYPE_REVOCATION === req.header(MESSAGE_TYPE)) {
                res.sendStatus(204);

                console.log(`${notification.subscription.type} notifications revoked!`);
                console.log(`reason: ${notification.subscription.status}`);
                console.log(`condition: ${JSON.stringify(notification.subscription.condition, null, 4)}`);
            } else {
                res.sendStatus(204);
                console.log(`Unknown message type: ${req.header(MESSAGE_TYPE)}`);
            }
        } else {
            console.log("403"); // Signatures didn't match.
            res.sendStatus(403);
        }
    }

    private getSecret() {
        const secret = process.env.TWITCH_EVENTSUB_SECRET;
        if (!secret) {
            throw new Error("TWITCH_EVENTSUB_SECRET is not set");
        }
        return secret;
    }

    // HMACを作成するために使うメッセージを構築する
    private async getHmacMessage(req: Request) {
        return (
            req.headers[TWITCH_MESSAGE_ID] +
            (req.headers[TWITCH_MESSAGE_TIMESTAMP] as string) +
            JSON.stringify(req.body)
        );
    }

    // HMACを取得する
    private getHmac(secret: string, message: string) {
        return crypto.createHmac("sha256", secret).update(message).digest("hex");
    }

    // 自分のハッシュがTwitchがヘッダーで渡したハッシュと一致するかを検証する
    private verifyMessage(hmac: string, verifySignature: string) {
        return crypto.timingSafeEqual(Buffer.from(hmac), Buffer.from(verifySignature));
    }
}
