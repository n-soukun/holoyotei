import { urlBase64ToUint8Array } from "./base64";

/** worker の VAPID_PUBLIC_KEY と同じ値 */
const VAPID_PUBLIC_KEY = "BOZLuef3f0OAcPYBcyxKXeIAJ5SP3fydxYh2Sv-bqPd0cT0SozLR-A7qE-91XGZS6D606j4BxU7o1RUQxIqgY8A";

function toBase64(buffer: ArrayBuffer): string {
    return btoa(String.fromCharCode(...new Uint8Array(buffer)));
}

/**
 * このブラウザのプッシュ通知の購読を作り（または取得し）、ログイン中のユーザーに登録する。
 * 通知が許可されていなければ何もしない（ここでは許可を求めない。許可は利用者の操作で求める）。
 * 失敗しても例外は投げず、false を返す。
 */
export async function registerPushSubscription(): Promise<boolean> {
    try {
        if (!("serviceWorker" in navigator) || !("Notification" in window)) return false;
        if (Notification.permission !== "granted") return false;

        const registration = await navigator.serviceWorker.ready;
        const subscription =
            (await registration.pushManager.getSubscription()) ??
            (await registration.pushManager.subscribe({
                userVisibleOnly: true,
                applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
            }));

        const p256dh = subscription.getKey("p256dh");
        const auth = subscription.getKey("auth");
        if (!p256dh || !auth) return false;

        const formData = new FormData();
        formData.append("endpoint", subscription.endpoint);
        formData.append("p256dh", toBase64(p256dh));
        formData.append("auth", toBase64(auth));
        const res = await fetch("/api/users/@me/web-push-subscription", { method: "POST", body: formData });
        if (!res.ok) throw new Error(`Failed to register push subscription: ${res.status}`);
        return true;
    } catch (error) {
        console.error("Web Push Subscription の登録に失敗しました:", error);
        return false;
    }
}
