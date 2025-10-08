import { useBlocker } from "@remix-run/react";
import { useEffect, useState } from "react";

export function useNavigationBlocker(when: boolean, message: string) {
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const blocker = useBlocker(
        ({ currentLocation, nextLocation }) => isClient && when && currentLocation.pathname !== nextLocation.pathname
    );

    // ブロックされた場合、確認ダイアログを表示してユーザーの選択に応じて遷移を続行/キャンセル
    useEffect(() => {
        if (!isClient) return;
        if (blocker.state !== "blocked") return;

        const ok = window.confirm(message);
        if (ok) {
            blocker.proceed();
        } else {
            blocker.reset();
        }
        // blocker が変わるたびに発火すれば十分。message が変わった場合も最新を使用
    }, [blocker, message, isClient]);

    useEffect(() => {
        if (!isClient) return;

        const handleBeforeUnload = (e: BeforeUnloadEvent) => {
            if (when) {
                e.preventDefault();
                e.returnValue = message;
                return message;
            }
        };

        window.addEventListener("beforeunload", handleBeforeUnload);
        return () => window.removeEventListener("beforeunload", handleBeforeUnload);
    }, [when, message, isClient]);

    return blocker;
}
