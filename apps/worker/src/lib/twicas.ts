import { TwiCasClient } from "twicas-api";
import { TwiCasWebHookReceiver } from "twicas-api/express";

import env from "../env.js";

export const twicasClient = new TwiCasClient({
    clientId: env.TWICAS_CLIENT_ID,
    clientSecret: env.TWICAS_CLIENT_SECRET,
});

export const twicasWebHookReceiver = new TwiCasWebHookReceiver(env.TWICAS_WEBHOOK_SIGNAITURE);

twicasWebHookReceiver.on("received", (payload) => {
    if (payload.broadcaster.is_live) {
        // TODO: ライブ開始時の処理
        console.log("TwitCastingライブ開始通知を受信しました:", payload);
    } else {
        // TODO: ライブ終了時の処理
        console.log("TwitCastingライブ終了通知を受信しました:", payload);
    }
});
