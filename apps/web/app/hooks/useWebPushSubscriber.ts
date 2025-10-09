import { useFetcher } from "@remix-run/react";
import { useAtom, useAtomValue } from "jotai";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { topicAtom } from "../atoms/topic.atom";
import { userAtom } from "../atoms/user.atom";
import { ActionData } from "../routes/api.users.@me.topics";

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

    const currentPermission = Notification.permission;

    if (currentPermission === "default") {
        const permission = await Notification.requestPermission();

        if (permission !== "granted") {
            return false;
        }
        return true;
    }

    return currentPermission === "granted";
};

export const useWebPushSubscriber = (topicId: string) => {
    const user = useAtomValue(userAtom);
    const [topics, setTopics] = useAtom(topicAtom);
    const [data, setData] = useState<ActionData | null>(null);
    const [reqStatus, setReqStatus] = useState<RequestStatus>("idle");
    const [result, setResult] = useState<boolean | null>(null);
    const fetcher = useFetcher<ActionData>();

    useEffect(() => {
        if (result === null) return;
        if (result) {
            setReqStatus("success");
        } else {
            setReqStatus("error");
        }
    }, [result]);

    useEffect(() => {
        if (fetcher.data) setData(fetcher.data);
    }, [fetcher.data]);

    useEffect(() => {
        if (fetcher.state === "idle" && data) {
            setResult(data.status === "success");
        }
    }, [data, fetcher.state, result]);

    const reset = () => {
        setData(null);
        setResult(null);
        setReqStatus("idle");
    };

    const setSubscription = async (mode: "subscribe" | "unsubscribe") => {
        setResult(null);
        setData(null);
        setReqStatus("pending");
        fetcher.data = undefined;
        if (mode === "subscribe") {
            const result = await requestNotificationPermission();
            if (!result) {
                toast.error("通知を登録できません", {
                    description: "通知が許可されていません。ブラウザの設定を確認してください。",
                });
                setResult(false);
                return false;
            }
        }

        const formData = new FormData();
        formData.append("topicId", topicId);
        formData.append("mode", mode);

        fetcher.submit(formData, {
            method: "POST",
            action: "/api/users/@me/topics",
        });

        if (mode === "unsubscribe") {
            setTopics(topics.filter((topic) => topic !== topicId));
        } else {
            setTopics([...topics, topicId]);
        }
    };

    const subscription: SubscriptionStatus =
        user !== null ? (topics.includes(topicId) ? "subscribed" : "unsubscribed") : "invalid";

    const status = {
        subscription,
        request: reqStatus,
    };

    return { status, setSubscription, reset };
};
