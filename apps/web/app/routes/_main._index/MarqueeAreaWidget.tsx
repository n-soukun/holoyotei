import { clsx } from "clsx";
import { Maximize2, Minimize2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useHoloTV } from "~/hooks/useHoloTV";

export interface MarqueeAreaWidgetProps {
    isTheaterMode?: boolean;
    onTheaterModeChange?: (isTheaterMode: boolean) => void;
}

export const MarqueeAreaWidget = ({ isTheaterMode, onTheaterModeChange }: MarqueeAreaWidgetProps) => {
    const { t } = useTranslation();
    const { program: holoTvProgram, setPlaying } = useHoloTV();
    const [isAnimating, setIsAnimating] = useState(false);
    const [key, setKey] = useState(0);
    const contentRef = useRef<string>("");

    const content =
        holoTvProgram && holoTvProgram.status === 1
            ? holoTvProgram.title
            : holoTvProgram
            ? t("marquee_area.next_program")
            : t("marquee_area.out_of_order");

    const link = holoTvProgram && holoTvProgram.status === 1 ? holoTvProgram.url : undefined;

    const handleClickLink = () => {
        if (link) {
            setPlaying(false);
            window.open(link, "_blank");
        }
    };

    useEffect(() => {
        if (contentRef.current !== content) {
            contentRef.current = content;
            setIsAnimating(true);
            setKey((prev) => prev + 1);

            // アニメーション終了後に通常表示に戻す
            const timer = setTimeout(() => {
                setIsAnimating(false);
            }, 3000); // アニメーション時間に合わせて調整

            return () => clearTimeout(timer);
        }
    }, [content]);

    return (
        <div className="w-full h-12 bg-gray-100 dark:bg-zinc-900 lg:rounded-t-2xl flex items-center gap-2 px-2">
            <div className=" flex items-center bg-card border border-border px-2 py-1 rounded-lg shrink-0 text-sm font-bold select-none">
                <div
                    className={clsx(
                        " w-2 h-2 rounded-full ",
                        holoTvProgram && holoTvProgram.status === 1 ? "bg-red-500" : "bg-gray-400 dark:bg-zinc-600"
                    )}
                ></div>
                <span className="ml-1">
                    {holoTvProgram?.status == 1 ? t("marquee_area.live") : t("marquee_area.offline")}{" "}
                </span>
            </div>
            <div className="relative min-w-0 grow">
                <div className=" absolute top-1/2 left-0 -translate-y-1/2 w-full overflow-hidden">
                    <a
                        key={key}
                        className={clsx(
                            " block truncate",
                            isAnimating && "animate-marquee-slide",
                            link && " hover:underline cursor-pointer"
                        )}
                        onClick={handleClickLink}
                    >
                        {content}
                    </a>
                </div>
            </div>

            <div className=" lg:block hidden">
                <button
                    className="p-1.5 rounded hover:bg-accent transition-colors"
                    onClick={() => onTheaterModeChange?.(!isTheaterMode)}
                >
                    {isTheaterMode ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
                </button>
            </div>
        </div>
    );
};
