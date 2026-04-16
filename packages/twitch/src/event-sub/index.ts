import crypto from "crypto";
import { Emitter } from "strict-event-emitter";
import z from "zod";

// 通知リクエストのヘッダー
const TWITCH_MESSAGE_ID = "Twitch-Eventsub-Message-Id".toLowerCase();
const TWITCH_MESSAGE_TIMESTAMP = "Twitch-Eventsub-Message-Timestamp".toLowerCase();
const TWITCH_MESSAGE_SIGNATURE = "Twitch-Eventsub-Message-Signature".toLowerCase();
const MESSAGE_TYPE = "Twitch-Eventsub-Message-Type".toLowerCase();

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
    private secret: string;

    constructor(secret: string) {
        super();
        this.secret = secret;
    }

    async handler(req: Request, res: Response): Promise<Response> {
        const rawBody = await req.text();
        const secret = this.getSecret();
        const message = this.getHmacMessage(req, rawBody);
        const hmac = HMAC_PREFIX + this.getHmac(secret, message); // 比較する署名

        const signature = req.headers.get(TWITCH_MESSAGE_SIGNATURE);

        if (true === this.verifyMessage(hmac, signature as string)) {
            console.log("signatures match");

            // ボディからJSONオブジェクトを取得し、メッセージを処理できるようにする
            const notification = JSON.parse(rawBody);

            if (MESSAGE_TYPE_NOTIFICATION === req.headers.get(MESSAGE_TYPE)) {
                if (notification.subscription.type === "stream.online") {
                    this.emit("streamOnline", StreamOnlineWebhookScheme.parse(notification));
                } else if (notification.subscription.type === "stream.offline") {
                    this.emit("streamOffline", StreamOfflineWebhookScheme.parse(notification));
                }

                console.log(`Event type: ${notification.subscription.type}`);
                console.log(JSON.stringify(notification.event, null, 4));

                return this.overrideResponse(res, {
                    init: {
                        status: 204,
                    },
                });
            } else if (MESSAGE_TYPE_VERIFICATION === req.headers.get(MESSAGE_TYPE)) {
                return this.overrideResponse(res, {
                    body: notification.challenge,
                    init: {
                        status: 200,
                        headers: {
                            "Content-Type": "text/plain",
                        },
                    },
                });
            } else if (MESSAGE_TYPE_REVOCATION === req.headers.get(MESSAGE_TYPE)) {
                console.log(`${notification.subscription.type} notifications revoked!`);
                console.log(`reason: ${notification.subscription.status}`);
                console.log(`condition: ${JSON.stringify(notification.subscription.condition, null, 4)}`);
                return this.overrideResponse(res, {
                    init: {
                        status: 204,
                    },
                });
            } else {
                console.log(`Unknown message type: ${req.headers.get(MESSAGE_TYPE)}`);
                return this.overrideResponse(res, {
                    init: {
                        status: 204,
                    },
                });
            }
        } else {
            console.log("403"); // Signatures didn't match.
            return this.overrideResponse(res, {
                init: {
                    status: 403,
                },
            });
        }
    }

    private getSecret() {
        return this.secret;
    }

    // HMACを作成するために使うメッセージを構築する
    private getHmacMessage(req: Request, body: string) {
        return req.headers.get(TWITCH_MESSAGE_ID) + (req.headers.get(TWITCH_MESSAGE_TIMESTAMP) as string) + body;
    }

    // HMACを取得する
    private getHmac(secret: string, message: string) {
        return crypto.createHmac("sha256", secret).update(message).digest("hex");
    }

    // 自分のハッシュがTwitchがヘッダーで渡したハッシュと一致するかを検証する
    private verifyMessage(hmac: string, verifySignature: string) {
        return crypto.timingSafeEqual(Buffer.from(hmac), Buffer.from(verifySignature));
    }

    private overrideResponse(
        res: Response,
        data?: {
            body?: string;
            init?: ResponseInit;
        }
    ): Response {
        // ステータスコードを設定
        let statusCode = res.status;
        if (data?.init?.status) {
            statusCode = data.init.status;
        }

        // ステータスメッセージを設定
        let statusText = res.statusText;
        if (data?.init?.statusText) {
            statusText = data.init.statusText;
        }

        // ヘッダーを設定
        let headers = res.headers;
        if (data?.init?.headers) {
            for (const [key, value] of Object.entries(data.init.headers)) {
                headers.set(key, value);
            }
        }

        // レスポンスボディを書き込んで終了
        let body: ReadableStream<any> | string | null = res.body;
        if (data?.body !== undefined) {
            body = data.body;
        }

        return new Response(body, {
            status: statusCode,
            statusText: statusText,
            headers: headers,
        });
    }
}
