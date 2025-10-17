import clsx from "clsx";
import { useState, useRef, useEffect } from "react";
import { useNonce } from "~/hooks/useNonce";

export interface ScrollableTextProps extends React.HTMLAttributes<HTMLDivElement> {}

export const ScrollableText = ({ className, children, ...props }: ScrollableTextProps) => {
    const [scrollEnabled, setScrollEnabled] = useState(false);
    const [animationDuration, setAnimationDuration] = useState("0s");
    const [stopKeyframe, setStopKeyframe] = useState(0);
    const [resetKeyframe, setResetKeyframe] = useState(0);
    const wrapperRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const nonce = useNonce();

    useEffect(() => {
        if (wrapperRef.current && contentRef.current) {
            const wrapperWidth = wrapperRef.current.offsetWidth;
            const contentWidth = contentRef.current.scrollWidth;

            if (contentWidth > wrapperWidth) {
                const speed = 50; // pixels per second
                const delay = 3; // seconds
                const resetDelay = 0.3;
                const durationSec = contentWidth / speed + delay + resetDelay;
                const duration = `${durationSec.toFixed(2)}s`;
                // 500ms ループ前にスクロールを止めるためのキーフレーム
                const secondPerFrame = (durationSec + delay + resetDelay) / 100;
                const stopframe = 100 - Math.floor(((delay + resetDelay) / secondPerFrame) * 100) / 100;
                const resetFrame = stopframe + resetDelay / secondPerFrame;
                setAnimationDuration(duration);
                setScrollEnabled(true);
                setStopKeyframe(stopframe);
                setResetKeyframe(resetFrame);
            } else {
                setScrollEnabled(false);
            }
        }
    }, []);

    return (
        <div ref={wrapperRef} className="relative w-full overflow-hidden whitespace-nowrap text-base/none" {...props}>
            <div
                ref={contentRef}
                nonce={nonce}
                style={
                    scrollEnabled
                        ? {
                              transform: "translateX(0%)",
                              animation: `scrollText ${animationDuration} linear infinite`,
                              animationDelay: "500ms",
                          }
                        : {}
                }
                className={clsx(" inline-block text-nowrap align-bottom text-base/none")}
            >
                <span className={className}>{children}</span>
            </div>
            <style nonce={nonce}>
                {`
          @keyframes scrollText {
            0% { transform: translateX(0%); }
            ${stopKeyframe}% { transform: translateX(-100%); }
            ${resetKeyframe}% { transform: translateX(-100%); }
            ${resetKeyframe + 0.01}% { transform: translateX(0%); }
            100% { transform: translateX(0%); }
          }
        `}
            </style>
        </div>
    );
};
