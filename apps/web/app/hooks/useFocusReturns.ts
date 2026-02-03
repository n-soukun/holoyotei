import { useEffect } from "react";

export const useFocusReturns = (onFocus: () => void | (() => unknown)) => {
    useEffect(() => {
        let cleanerFn: (() => unknown) | void;

        const handleFocus = () => {
            if (cleanerFn) {
                cleanerFn();
                cleanerFn = undefined;
            }
            cleanerFn = onFocus();
        };

        const handleVisibilityChange = () => {
            if (document.visibilityState === "visible") {
                handleFocus();
            }
        };

        document.addEventListener("visibilitychange", handleVisibilityChange);
        window.addEventListener("focus", handleFocus);
        return () => {
            document.removeEventListener("visibilitychange", handleVisibilityChange);
            window.removeEventListener("focus", handleFocus);
        };
    }, [onFocus]);
};
