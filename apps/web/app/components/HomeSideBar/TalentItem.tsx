import { useSetAtom } from "jotai";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { FaTrash } from "react-icons/fa";
import { RxDragHandleDots2 } from "react-icons/rx";

import { holoTvPlayingAtom } from "../../atoms/holotv.atom";
import { ScrollableText } from "../../components/ScrollableText";
import { TalentHoverCard } from "../../components/TalentHoverCard";
import { useTranslation } from "react-i18next";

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
    const anchorRef = useRef<HTMLAnchorElement>(null);
    const { t } = useTranslation();

    const [hover, setHover] = useState(false);
    const [isFocusVidible, setIsFocusVisible] = useState(false);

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

            if (anchorRef) {
                const anchorNode = anchorRef.current;
                if (anchorNode) {
                    anchorNode.addEventListener("focus", () => {
                        if (anchorNode.matches(":focus-visible")) {
                            setIsFocusVisible(true);
                        }
                    });
                    anchorNode.addEventListener("blur", () => {
                        setIsFocusVisible(false);
                    });
                }
            }

            return () => {
                node.removeEventListener("mouseenter", handleMouseEnter);
                node.removeEventListener("mouseleave", handleMouseLeave);
            };
        }
    }, [hover, isFocusVidible]);

    const handleClick = (e: React.MouseEvent) => {
        if (isEditing) {
            e.preventDefault();
            e.stopPropagation();
            return;
        }
        setPlaying(false);
    };

    const handleDelete = () => {
        if (onDeleted) {
            onDeleted();
        }
    };

    return (
        <a
            className="block group focus:outline-hidden"
            ref={anchorRef}
            href={isEditing ? undefined : url}
            target={isEditing ? undefined : "_blank"}
            rel="noreferrer"
            onClick={handleClick}
        >
            <div
                ref={ref}
                className={clsx(
                    "flex items-center h-[52px] p-1.5 rounded-lg transition-[background-color,box-shadow] duration-200 ",
                    "hover:bg-white/90 group-focus-visible:bg-white/90",
                    "dark:hover:bg-zinc-800/90 dark:group-focus-visible:bg-gray-800/90",
                    status === "live"
                        ? [
                              "hover:shadow-md hover:shadow-red-100 dark:hover:shadow-red-900 ",
                              "group-focus-visible:shadow-md group-focus-visible:shadow-red-100 dark:group-focus-visible:shadow-red-900 ",
                          ]
                        : status === "online"
                        ? [
                              "hover:shadow-md hover:shadow-green-100 dark:hover:shadow-green-900",
                              "group-focus-visible:shadow-md group-focus-visible:shadow-green-100 dark:group-focus-visible:shadow-green-900",
                          ]
                        : [
                              "hover:shadow-md hover:shadow-sky-100 dark:hover:shadow-sky-900",
                              "group-focus-visible:shadow-md group-focus-visible:shadow-sky-100 dark:group-focus-visible:shadow-sky-900",
                          ]
                )}
            >
                {isEditing && (
                    <div className="mr-1.5 text-gray-500">
                        <RxDragHandleDots2 />
                    </div>
                )}
                <TalentHoverCard talentId={id} className="shrink-0">
                    <div className="relative">
                        <img
                            className="w-9 h-9 rounded-full overflow-hidden"
                            src={icon}
                            alt={t("screen_reader.talent_icon", { name })}
                        />
                        {status === "live" && (
                            <div
                                className={clsx(
                                    "absolute -right-0.5 -bottom-0.5 w-3.5 h-3.5 rounded-full",
                                    "bg-red-500 border-2 border-white",
                                    "dark:border-zinc-900"
                                )}
                            ></div>
                        )}
                        {status === "online" && (
                            <div
                                className={clsx(
                                    "absolute -right-0.5 -bottom-0.5 w-3.5 h-3.5 rounded-full",
                                    "bg-green-500 border-2 border-white",
                                    "dark:border-zinc-900"
                                )}
                            ></div>
                        )}
                    </div>
                </TalentHoverCard>
                <div className=" grow ml-3 min-w-0 flex flex-col">
                    <div
                        className={clsx(
                            " text-gray-800 dark:text-zinc-200 text-base/5 font-medium",
                            isEditing ? "text-sm line-clamp-2" : "line-clamp-1"
                        )}
                    >
                        {name}
                    </div>
                    {!isEditing && (
                        <>
                            {message && (hover || isFocusVidible) ? (
                                <ScrollableText className="text-gray-600 dark:text-zinc-400 text-xs/5">
                                    {message}
                                </ScrollableText>
                            ) : (
                                <div className="text-gray-600 dark:text-zinc-400 text-xs/5 line-clamp-1">{message}</div>
                            )}
                        </>
                    )}
                </div>
                {isEditing && (
                    <button
                        className=" ml-1.5 p-2 text-xs text-gray-400 hover:text-red-500 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition-colors duration-100 "
                        onClick={handleDelete}
                    >
                        <FaTrash />
                    </button>
                )}
            </div>
        </a>
    );
};

export const TalentItemSkeleton = () => {
    return (
        <div className=" flex items-center p-1.5 h-[52px]">
            <div className="shrink-0 w-9 h-9 rounded-full bg-gray-300 dark:bg-zinc-700"></div>
            <div className=" grow ml-3 min-w-0 flex flex-col">
                <div className=" w-20 h-4 mt-[2px] rounded bg-gray-300 dark:bg-zinc-700"></div>
                <div className=" w-36 h-3 mt-[6px] rounded bg-gray-300 dark:bg-zinc-700"></div>
            </div>
        </div>
    );
};
