import { useAtomValue, useSetAtom } from "jotai";
import { useState } from "react";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { topicAtom } from "../atoms/topic.atom";
import { userAtom } from "../atoms/user.atom";
import { registerPushSubscription } from "../utils/webPush";

type SubscriptionStatus = "unsubscribed" | "subscribed" | "invalid";

type RequestStatus = "pending" | "success" | "error" | "idle";

export type WebPushSubscriberStatus = {
    subscription: SubscriptionStatus;
    request: RequestStatus;
};

const requestNotificationPermission = async () => {
    if (!("Notification" in window)) {
        return false;
    }
    if (Notification.permission === "default") {
        return (await Notification.requestPermission()) === "granted";
    }
    return Notification.permission === "granted";
};

export const useWebPushSubscriber = (topicId: string) => {
    const { t } = useTranslation();
    const user = useAtomValue(userAtom);
    const topics = useAtomValue(topicAtom);
    const setTopics = useSetAtom(topicAtom);
    const [reqStatus, setReqStatus] = useState<RequestStatus>("idle");

    const reset = () => {
        setReqStatus("idle");
    };

    const setSubscription = async (mode: "subscribe" | "unsubscribe") => {
        setReqStatus("pending");

        if (mode === "subscribe") {
            const granted = await requestNotificationPermission();
            if (!granted) {
                toast.error("通知を登録できません", {
                    description: "通知が許可されていません。ブラウザの設定を確認してください。",
                });
                setReqStatus("error");
                return false;
            }
            // 許可された直後は、このブラウザの購読がまだ登録されていないことがある
            await registerPushSubscription();
        }

        const formData = new FormData();
        formData.append("topicId", topicId);
        formData.append("mode", mode);

        try {
            const res = await fetch("/api/users/@me/topics", { method: "POST", body: formData });
            if (!res.ok) throw new Error(`Failed to ${mode} topic: ${res.status}`);
        } catch (error) {
            // 失敗したら表示は変えない（登録済みの表示に切り替えない）
            console.error(error);
            toast.error(t("error.topic_subscribe"));
            setReqStatus("error");
            return false;
        }

        // 成功したときだけ、表示中の購読状態を更新する
        setTopics((current) =>
            mode === "unsubscribe"
                ? current.filter((topic) => topic !== topicId)
                : current.includes(topicId)
                  ? current
                  : [...current, topicId]
        );
        setReqStatus("success");
        return true;
    };

    const subscription: SubscriptionStatus =
        user !== null ? (topics.includes(topicId) ? "subscribed" : "unsubscribed") : "invalid";

    const status = {
        subscription,
        request: reqStatus,
    };

    return { status, setSubscription, reset };
};
