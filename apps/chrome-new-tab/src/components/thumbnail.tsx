import { clsx } from "clsx";
import { useRef } from "react";
import { MdLiveTv } from "react-icons/md";

export interface ThumbnailProps {
    url: string;
    src: string;
    isLive?: boolean;
    isScheduled?: boolean;
    duration?: number;
    className?: string;
}

export const Thumbnail = (props: ThumbnailProps) => {
    const ref = useRef<HTMLDivElement>(null);

    const timeText = (sec: number) => {
        const hours = Math.floor(sec / 3600);
        const minutes = Math.floor((sec % 3600) / 60);
        const seconds = sec % 60;
        return [hours, minutes, seconds]
            .filter((v, i) => v > 0 || i > 0)
            .map((v) => v.toString().padStart(2, "0"))
            .join(":");
    };

    return (
        <div ref={ref} className={clsx("group relative aspect-video rounded-lg overflow-hidden", props.className)}>
            <img className=" w-full h-full object-cover" src={props.src} alt="thumbnail" />
            <div
                className={clsx(
                    "absolute flex items-center top-0 left-0 bg-black/75 px-2 py-1 rounded-br-lg text-white font-bold transition-opacity duration-200 ease-in-out",
                    " group-hover:opacity-0",
                    props.isLive && "bg-red-500"
                )}
            >
                {props.isLive ? (
                    <>
                        <span className="text-sm/[14px] mr-1" aria-hidden={true}>
                            <MdLiveTv />
                        </span>
                        <span className="text-xs/[14px]">ライブ</span>
                    </>
                ) : props.isScheduled ? (
                    <span className="text-xs/[14px]">配信予定</span>
                ) : props.duration ? (
                    <>
                        <span className="text-xs/[14px]">{timeText(props.duration)}</span>
                    </>
                ) : null}
            </div>
        </div>
    );
};
