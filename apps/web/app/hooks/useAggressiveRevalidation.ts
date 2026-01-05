import { useRevalidator } from "react-router";
import { useEffect, useRef } from "react";

export function useSmartRevalidation() {
    const revalidator = useRevalidator();
    const lastHiddenTime = useRef<number>(0);

    useEffect(() => {
        const handleVisibilityChange = () => {
            // 1. バックグラウンドに入った時刻を記録
            if (document.visibilityState === "hidden") {
                lastHiddenTime.current = Date.now();
            }

            // 2. フォアグラウンドに戻ってきた時
            if (document.visibilityState === "visible") {
                const now = Date.now();
                const timeAway = now - lastHiddenTime.current;

                // 【調整ポイント】
                // 5分 (300,000ms) 以上バックグラウンドにいたら、ソケットが切れているとみなして再検証
                // ※ スマホのサスペンド対策なら 10秒〜1分 程度でも良いかもしれません
                const THRESHOLD_MS = 10 * 1000; // ここでは10秒に設定

                if (lastHiddenTime.current > 0 && timeAway > THRESHOLD_MS) {
                    console.log(`User returned after ${timeAway}ms. Revalidating...`);

                    // Pixel対策の遅延は維持
                    setTimeout(() => {
                        if (navigator.onLine) {
                            revalidator.revalidate();
                        }
                    }, 500);
                }
            }
        };

        // freeze/resume は「確実に凍結された」場合なので、時間は気にせず実行して良い
        const handleResume = () => {
            console.log("Resumed from freeze.");
            setTimeout(() => {
                if (navigator.onLine) revalidator.revalidate();
            }, 500);
        };

        document.addEventListener("visibilitychange", handleVisibilityChange);
        document.addEventListener("resume", handleResume);

        return () => {
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            document.removeEventListener("resume", handleResume);
        };
    }, [revalidator]);
}
