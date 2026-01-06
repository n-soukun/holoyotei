import clsx from "clsx";
import { useEffect } from "react";

const styleId = "holoyotei-audio-spinner-style";
const styleContent = `
@keyframes holoyotei-audio-spinner-bounce-a {
    0% { transform: scaleY(0.35); }
    15% { transform: scaleY(1); }
    35% { transform: scaleY(0.5); }
    55% { transform: scaleY(1); }
    75% { transform: scaleY(0.65); }
    100% { transform: scaleY(0.35); }
}

@keyframes holoyotei-audio-spinner-bounce-b {
    0% { transform: scaleY(0.35); }
    20% { transform: scaleY(0.6); }
    40% { transform: scaleY(1); }
    60% { transform: scaleY(0.45); }
    80% { transform: scaleY(1); }
    100% { transform: scaleY(0.35); }
}

@keyframes holoyotei-audio-spinner-bounce-c {
    0% { transform: scaleY(0.35); }
    18% { transform: scaleY(0.9); }
    36% { transform: scaleY(0.4); }
    58% { transform: scaleY(1); }
    78% { transform: scaleY(0.55); }
    100% { transform: scaleY(0.35); }
}
`;

const ensureStyle = ({ nonce }: { nonce?: string } = {}) => {
    if (typeof document === "undefined") return;
    if (document.getElementById(styleId)) return;
    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = styleContent;
    if (nonce) {
        style.nonce = nonce;
    }
    document.head.appendChild(style);
};

export interface AudioSpinnerProps {
    size?: number;
    color?: string;
    ariaLabel?: string;
    className?: string;
    visible?: boolean;
    nonce?: string;
}

export const AudioSpinner = ({
    size = 14,
    color = "currentColor",
    ariaLabel = "audio-loading",
    className,
    visible = true,
    nonce,
}: AudioSpinnerProps) => {
    useEffect(() => {
        ensureStyle({ nonce });
    }, []);

    if (!visible) return null;

    const barWidth = Math.max(1, Math.round(size / 4));
    const barGap = Math.max(1, Math.round(size / 10));
    const barHeight = Math.max(6, Math.round(size));
    const animations = [
        { name: "holoyotei-audio-spinner-bounce-a", delay: 0, duration: 1 },
        { name: "holoyotei-audio-spinner-bounce-b", delay: 0.12, duration: 1.1 },
        { name: "holoyotei-audio-spinner-bounce-c", delay: 0.24, duration: 0.95 },
    ];

    return (
        <span
            role="status"
            aria-label={ariaLabel}
            className={clsx("holoyotei-audio-spinner", className)}
            style={{
                display: "inline-flex",
                alignItems: "flex-end",
                gap: barGap,
                height: size,
                color,
                lineHeight: 0,
            }}
            nonce={nonce}
        >
            {animations.map(({ name, delay, duration }, index) => (
                <span
                    key={index}
                    className="holoyotei-audio-spinner__bar"
                    style={{
                        width: barWidth,
                        height: barHeight,
                        backgroundColor: color,
                        borderRadius: barWidth,
                        animation: `${name} ${duration}s cubic-bezier(0.45, 0.05, 0.55, 0.95) ${delay}s infinite`,
                        transformOrigin: "center bottom",
                    }}
                    nonce={nonce}
                />
            ))}
        </span>
    );
};
