import { useState } from "react";
import clsx from "clsx";

import { ScrollableText } from "../../components/ScrollableText";
import { TalentHoverCard } from "../../components/TalentHoverCard";
import { useTranslation } from "react-i18next";
import { useHoloTV } from "~/hooks/useHoloTV";
import { Link } from "react-router";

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
    nonce?: string;
    talentHoverCardForceMount?: true;
}

export const TalentItem = ({
    id,
    name,
    message,
    icon,
    status,
    url,
    talentHoverCardForceMount,
    nonce,
}: TalentItemProps) => {
    const { setPlaying } = useHoloTV();
    const { t } = useTranslation();

    const [isHovered, setIsHovered] = useState(false);
    const [isFocusVisible, setIsFocusVisible] = useState(false);

    const handleClick = (e: React.MouseEvent) => {
        setPlaying(false);
    };

    return (
        <Link
            className="block group focus:outline-hidden"
            to={url}
            target={"_blank"}
            rel="noreferrer"
            onClick={handleClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) {
                    setIsFocusVisible(true);
                }
            }}
            onBlur={() => setIsFocusVisible(false)}
        >
            <div
                className={clsx(
                    "flex items-center h-[52px] p-2 rounded-lg transition-[background-color,box-shadow] duration-200 ",
                    "hover:bg-white/90 group-focus-visible:bg-white/90",
                    "dark:hover:bg-zinc-800/90 dark:group-focus-visible:bg-gray-800/90"
                )}
            >
                <TalentHoverCard talentId={id} className="shrink-0" forceMount={talentHoverCardForceMount}>
                    <div className="relative">
                        <img
                            className="w-8 h-8 rounded-full overflow-hidden"
                            src={icon}
                            alt={t("screen_reader.talent_icon", { name })}
                        />
                        {status === "live" && (
                            <div
                                className={clsx(
                                    "absolute -right-0.5 -bottom-0.5 w-3.5 h-3.5 rounded-full",
                                    "bg-red-500 border-2 border-card"
                                )}
                            ></div>
                        )}
                        {status === "online" && (
                            <div
                                className={clsx(
                                    "absolute -right-0.5 -bottom-0.5 w-3.5 h-3.5 rounded-full",
                                    "bg-green-500 border-2 border-card"
                                )}
                            ></div>
                        )}
                    </div>
                </TalentHoverCard>
                <div className=" grow ml-3 min-w-0 flex flex-col">
                    <div className={clsx(" text-gray-800 dark:text-zinc-200 text-sm/5 font-medium line-clamp-1")}>
                        {name}
                    </div>
                    <>
                        {message && (isHovered || isFocusVisible) ? (
                            <ScrollableText className="text-gray-600 dark:text-zinc-400 text-xs/5">
                                {message}
                            </ScrollableText>
                        ) : (
                            <div className="text-gray-600 dark:text-zinc-400 text-xs/5 line-clamp-1">{message}</div>
                        )}
                    </>
                </div>
            </div>
        </Link>
    );
};

export const TalentItemSkeleton = () => {
    return (
        <div className=" flex items-center p-1.5 h-[52px]">
            <div className="shrink-0 w-8 h-8 rounded-full bg-gray-300 dark:bg-zinc-700"></div>
            <div className=" grow ml-3 min-w-0 flex flex-col">
                <div className=" w-20 h-3 mt-0.5 rounded bg-gray-300 dark:bg-zinc-700"></div>
                <div className=" w-36 h-3 mt-1.25 rounded bg-gray-300 dark:bg-zinc-700"></div>
            </div>
        </div>
    );
};
