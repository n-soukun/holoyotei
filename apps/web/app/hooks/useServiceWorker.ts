import { useEffect } from "react";
import { useRegisterSW } from "virtual:pwa-register/react";
import { registerPushSubscription } from "../utils/webPush";

/**
 * Service Worker を登録する。
 * ログイン中（enable）で通知がすでに許可されていれば、プッシュ通知の購読をユーザーに登録する。
 * 未ログインの人や、まだ許可していない人に通知の許可を求めることはしない。
 */
export const useServiceWorker = (enable: boolean) => {
    useRegisterSW({
        onRegisterError(error) {
            console.error("Service Worker の登録に失敗しました:", error);
        },
    });

    useEffect(() => {
        if (enable) registerPushSubscription();
    }, [enable]);
};
