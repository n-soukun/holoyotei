import { useState } from "react";
import { TFunction } from "i18next";
import { Trans, useTranslation } from "react-i18next";
import { IoAdd } from "react-icons/io5";
import { FaHeart } from "react-icons/fa";

import { useAuthFetcher } from "../../hooks/useAuthFetcher";
import { getFormattedDate } from "../../hooks/useFormattedDate";
import { SectionTitle } from "../../components/SectionTitle";
import { EditMyoshiDialog } from "~/components/EditMyoshiDialog";
import { TalentData, TalentItem, TalentItemSkeleton } from "./TalentItem";
import { useHoloTV } from "~/hooks/useHoloTV";
import { Edit } from "lucide-react";
import { cn } from "~/lib/utils";
import { toast } from "sonner";

function createMessage(talent: TalentData, t: TFunction): string | undefined {
    let message;
    if (talent.isLive) {
        message = talent.programTitle ?? "";
    } else if (talent.colabo?.isLive) {
        message = talent.colabo?.title ?? "";
    } else if (talent.scheduledAt || talent.colabo?.scheduledAt) {
        const programs = [{ title: talent.programTitle, scheduledAt: talent.scheduledAt, isColabo: false }];
        if (talent.colabo) {
            programs.push({
                title: talent.colabo.title,
                scheduledAt: talent.colabo.scheduledAt,
                isColabo: true,
            });
        }

        // 早い方を表示
        programs.sort((a, b) => {
            if (!a.scheduledAt) return 1;
            if (!b.scheduledAt) return -1;
            return new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime();
        });
        if (programs[0].isColabo) {
            message = t("video_info.scheduled_colabo", {
                value: getFormattedDate(new Date(programs[0].scheduledAt!), "short", t),
            });
        } else {
            message = t("video_info.scheduled_stream", {
                value: getFormattedDate(new Date(programs[0].scheduledAt!), "short", t),
            });
        }
    }
    return message;
}

export interface MyoshiListProps {
    className?: string;
    talents: TalentData[];
    onChange?: () => void;
    open?: boolean;
}

export interface TalentSimpleData {
    id: number;
    nameJp: string;
    nameEn: string;
    icon: string;
}

export const DummyMyoshiList = ({ className, open = true }: { className?: string; open?: boolean }) => {
    const { login } = useAuthFetcher();
    return (
        <div
            className={cn(
                "relative transition-[width,padding] duration-100 ease-in-out py-3 pr-2",
                !open && "w-[60px] overflow-hidden",
                className
            )}
        >
            <div className={cn("w-full select-none")}>
                <div className={cn(" py-1 ", open ? "px-6" : "px-5")}>
                    <SectionTitle
                        open={open}
                        className="grow"
                        icon={<FaHeart />}
                        iconColor="text-pink-600 dark:text-pink-500"
                        bgGradient="from-pink-600 to-rose-500 dark:from-pink-500 dark:to-rose-400"
                    >
                        <Trans i18nKey="talent_list.myoshi" />
                    </SectionTitle>
                </div>
                <div className={cn(open ? " px-4" : " px-1.5")}>
                    <div className=" flex p-2">
                        <div className="shrink-0 w-8 h-8 rounded-full bg-gray-300 dark:bg-zinc-700"></div>
                        <div className=" grow ml-3 min-w-0 flex flex-col">
                            <div className=" w-20 h-3 mt-0.5 rounded bg-gray-300 dark:bg-zinc-700"></div>
                            <div className=" w-36 h-3 mt-1.25 rounded bg-gray-300 dark:bg-zinc-700"></div>
                        </div>
                    </div>
                </div>
            </div>
            <div
                className={cn(
                    " absolute w-full h-full top-0 left-0 flex items-center justify-center rounded-lg text-xs font-bold text-nowrap overflow-hidden",
                    "bg-background/70 text-gray-800",
                    "dark:bg-background/70 dark:text-zinc-200"
                )}
            >
                {open && (
                    <Trans
                        i18nKey="talent_list.myoshi_login"
                        components={{
                            login: (
                                <button className=" text-blue-600 hover:underline" onClick={login}>
                                    <Trans i18nKey="account_menu.login" />
                                </button>
                            ),
                            // For English
                            space: <span className="mr-1"></span>,
                        }}
                    />
                )}
            </div>
        </div>
    );
};

export const MyoshiList = ({ className, talents, onChange, open = true }: MyoshiListProps) => {
    const { t, i18n } = useTranslation();
    const isJP = i18n.language === "ja";
    const { syncProgram } = useHoloTV();

    const [isEditOpen, setIsEditOpen] = useState(false);

    const handleSave = async (idList: number[]): Promise<boolean> => {
        try {
            const res = await fetch("/api/users/@me/favorite-talents", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ talentId: idList.join(",") }),
            });
            if (!res.ok) throw new Error(`Failed to save favorite talents: ${res.status}`);
        } catch (error) {
            console.error(error);
            toast.error(t("talent_list.myoshi_save_error"));
            return false;
        }
        setIsEditOpen(false);
        syncProgram();
        if (onChange) {
            onChange();
        }
        return true;
    };

    return (
        <div
            className={cn(
                "w-64 py-3 pr-2 transition-[width,padding] duration-100 ease-in-out",
                !open && "w-[68px] overflow-hidden ",
                className
            )}
        >
            <div className={cn(open ? "px-4" : "px-3")}>
                <button
                    className={cn(
                        "px-2 py-1 hover:bg-white/90 dark:hover:bg-zinc-800/90 w-full rounded-lg cursor-pointer"
                    )}
                    onClick={() => setIsEditOpen(true)}
                >
                    <SectionTitle
                        open={open}
                        icon={<FaHeart />}
                        iconColor="text-pink-600 dark:text-pink-500"
                        bgGradient="from-pink-600 to-rose-500 dark:from-pink-500 dark:to-rose-400"
                    >
                        <div className=" flex items-center justify-between">
                            <Trans i18nKey="talent_list.myoshi" />
                            <span className=" text-gray-500 dark:text-zinc-400 text-xs">
                                <Edit size={16} />
                            </span>
                        </div>
                    </SectionTitle>
                </button>
            </div>
            <div className={cn(open ? " px-4" : " px-1.5")}>
                <div className="flex flex-col">
                    {talents.length > 0 ? (
                        talents.map((talent, i) => {
                            return (
                                <TalentItem
                                    key={i}
                                    id={talent.id}
                                    name={isJP ? talent.nameJp : talent.nameEn}
                                    icon={talent.icon}
                                    message={createMessage(talent, t)}
                                    status={talent.isLive ? "live" : talent.colabo?.isLive ? "online" : "offline"}
                                    url={talent.url}
                                />
                            );
                        })
                    ) : (
                        <button
                            className={cn(
                                " m-1.5 border-2 border-dashed rounded-lg p-2 text-center text-xs/5",
                                "border-gray-300 text-gray-500 hover:bg-gray-50",
                                "dark:border-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-950"
                            )}
                            onClick={() => setIsEditOpen(true)}
                        >
                            {open ? <Trans i18nKey="talent_list.myoshi_empty" /> : <IoAdd />}
                        </button>
                    )}
                </div>
            </div>
            <EditMyoshiDialog
                open={isEditOpen}
                onOpenChange={(open: boolean) => setIsEditOpen(open)}
                onSave={handleSave}
            />
        </div>
    );
};

export const MyoshiListSkeleton = ({ className }: { className?: string }) => {
    return (
        <div className={cn("w-64 py-3 pr-2", className)}>
            <div className=" py-1 px-6">
                <SectionTitle
                    icon={<FaHeart />}
                    iconColor="text-pink-600 dark:text-pink-500"
                    bgGradient="from-pink-600 to-rose-500 dark:from-pink-500 dark:to-rose-400"
                >
                    <div className=" flex items-center justify-between">
                        <Trans i18nKey="talent_list.myoshi" />
                    </div>
                </SectionTitle>
            </div>
            <div className="px-4">
                <div className="flex flex-col">
                    {[...Array(3)].map((_, i) => (
                        <TalentItemSkeleton key={i} />
                    ))}
                </div>
            </div>
        </div>
    );
};
