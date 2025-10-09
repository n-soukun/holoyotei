import { useSetAtom } from "jotai";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { FaTrash } from "react-icons/fa";
import { RxDragHandleDots2 } from "react-icons/rx";

import { holoTvPlayingAtom } from "../../atoms/holotv.atom";
import { ScrollableText } from "../../components/ScrollableText";
import { TalentHoverCard } from "../../components/TalentHoverCard";

export interface TalentData {
    id: number;
    nameJp: string;
    nameEn: string;
    icon: string;
    programTitle: string | null;
    scheduledAt: string | null;
    url: string;
    isLive: boolean;
    colabo?: {
        title: string;
        isLive: boolean;
        scheduledAt: string;
    } | null;
}

export type TalentStatus = "live" | "online" | "offline";

export interface TalentItemProps {
    id: number;
    name: string;
    message?: string;
    icon: string;
    status: TalentStatus;
    url: string;
    isEditing?: boolean;
    onDeleted?: () => void;
}

export const TalentItem = ({ id, name, message, icon, status, url, isEditing, onDeleted }: TalentItemProps) => {
    const setPlaying = useSetAtom(holoTvPlayingAtom);
    const ref = useRef<HTMLDivElement>(null);

    const [hover, setHover] = useState(false);

    useEffect(() => {
        const node = ref.current;
        if (node) {
            const handleMouseEnter = () => {
                setHover(true);
            };

            const handleMouseLeave = () => {
                setHover(false);
            };

            node.addEventListener("mouseenter", handleMouseEnter);
            node.addEventListener("mouseleave", handleMouseLeave);

            return () => {
                node.removeEventListener("mouseenter", handleMouseEnter);
                node.removeEventListener("mouseleave", handleMouseLeave);
            };
        }
    }, [hover]);

    const handleClick = () => {
        setPlaying(false);
    };

    const handleDelete = () => {
        if (onDeleted) {
            onDeleted();
        }
    };

    const content = (
        <div
            ref={ref}
            className={clsx(
                "flex items-center h-[52px] p-1.5 rounded-lg transition-[background-color,_box-shadow] duration-200 hover:bg-white/90",
                status === "live"
                    ? " hover:shadow-md hover:shadow-red-100"
                    : status === "online"
                    ? " hover:shadow-md hover:shadow-green-100"
                    : " hover:shadow-md hover:shadow-sky-100"
            )}
        >
            {isEditing && (
                <div className="mr-1.5 text-gray-500">
                    <RxDragHandleDots2 />
                </div>
            )}
            <TalentHoverCard talentId={id} className="flex-shrink-0">
                <div className="relative">
                    <img className="w-9 h-9 rounded-full overflow-hidden" src={icon} alt="talent icon" />
                    {status === "live" && (
                        <div className="absolute -right-0.5 -bottom-0.5 w-3.5 h-3.5 bg-red-500 border-2 border-white rounded-full"></div>
                    )}
                    {status === "online" && (
                        <div className="absolute -right-0.5 -bottom-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></div>
                    )}
                </div>
            </TalentHoverCard>
            <div className=" flex-grow ml-3 min-w-0 flex flex-col">
                <div
                    className={clsx(
                        " text-gray-800 text-base/5 font-medium",
                        isEditing ? "text-sm line-clamp-2" : "line-clamp-1"
                    )}
                >
                    {name}
                </div>
                {!isEditing && (
                    <>
                        {message && hover ? (
                            <ScrollableText className="text-gray-600 text-xs/5">{message}</ScrollableText>
                        ) : (
                            <div className="text-gray-600 text-xs/5 line-clamp-1">{message}</div>
                        )}
                    </>
                )}
            </div>
            {isEditing && (
                <button
                    className=" ml-1.5 p-2 text-xs text-gray-400 hover:text-red-500 hover:bg-red-100 rounded-lg transition-colors duration-100 "
                    onClick={handleDelete}
                >
                    <FaTrash />
                </button>
            )}
        </div>
    );

    return isEditing ? (
        <>{content}</>
    ) : (
        <a className="block" href={url} target="_blank" rel="noreferrer" onClick={handleClick}>
            {content}
        </a>
    );
};

export const TalentItemSkeleton = () => {
    return (
        <div className=" flex items-center p-1.5 h-[52px]">
            <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gray-300"></div>
            <div className=" flex-grow ml-3 min-w-0 flex flex-col">
                <div className=" w-20 h-4 mt-[2px] rounded bg-gray-300"></div>
                <div className=" w-36 h-3 mt-[6px] rounded bg-gray-300"></div>
            </div>
        </div>
    );
};
