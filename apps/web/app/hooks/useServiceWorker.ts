import { urlBase64ToUint8Array } from "../utils/base64";
import { useRegisterSW } from "virtual:pwa-register/react";

export const useServiceWorker = (enable: boolean) => {
    const { updateServiceWorker } = useRegisterSW({
        onRegistered(r) {
            // 登録成功
            console.log("Service Worker registered", r);
            if (!r) return;

            const VAPID_PUBLIC_KEY =
                "BOZLuef3f0OAcPYBcyxKXeIAJ5SP3fydxYh2Sv-bqPd0cT0SozLR-A7qE-91XGZS6D606j4BxU7o1RUQxIqgY8A";
            r.pushManager
                .subscribe({
                    userVisibleOnly: true,
                    applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
                })
                .then((subscription) => {
                    const formData = new FormData();
                    formData.append("endpoint", subscription.endpoint);
                    const p256dh = subscription.getKey("p256dh");
                    const auth = subscription.getKey("auth");
                    if (!p256dh || !auth) return;
                    formData.append(
                        "p256dh",
                        btoa(String.fromCharCode.apply(null, Array.from(new Uint8Array(p256dh))))
                    );
                    formData.append("auth", btoa(String.fromCharCode.apply(null, Array.from(new Uint8Array(auth)))));
                    fetch("/api/users/@me/web-push-subscription", {
                        method: "POST",
                        body: formData,
                    }).then((res) => {
                        if (res.ok) {
                            console.log("Web Push Subscription 登録成功");
                        } else {
                            console.error("Web Push Subscription 登録失敗");
                        }
                    });
                });
        },
        onNeedRefresh() {
            // 新しいSWが来たときのUI更新処理
        },
        onOfflineReady() {
            console.log("PWA ready to work offline");
        },
    });
};
