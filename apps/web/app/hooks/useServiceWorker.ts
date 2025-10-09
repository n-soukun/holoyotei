import { useEffect, useState } from "react";
import { urlBase64ToUint8Array } from "../utils/base64";

export const useServiceWorker = (enable: boolean) => {
    const [_enable, setEnable] = useState(false);
    useEffect(() => {
        if (_enable !== enable) {
            setEnable(enable);
            if (enable === false) {
                return;
            }
        } else {
            return;
        }
        if ("serviceWorker" in navigator) {
            navigator.serviceWorker
                .register("/sw.js")
                .then((registration) => {
                    const VAPID_PUBLIC_KEY =
                        "BOZLuef3f0OAcPYBcyxKXeIAJ5SP3fydxYh2Sv-bqPd0cT0SozLR-A7qE-91XGZS6D606j4BxU7o1RUQxIqgY8A";
                    registration.pushManager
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
                            formData.append(
                                "auth",
                                btoa(String.fromCharCode.apply(null, Array.from(new Uint8Array(auth))))
                            );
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
                })
                .catch((error) => {
                    console.log("Service Worker 登録失敗:", error);
                });
        }
    }, [enable, _enable]);
};
