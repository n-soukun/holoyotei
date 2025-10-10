import { clsx } from "clsx";
import { useEffect, useState } from "react";
import { Trans, useTranslation } from "react-i18next";
import { FaHeart, FaPlus, FaCheck } from "react-icons/fa";
import type { Talent } from "@holoyotei/db";

import { useFormattedDate } from "../../hooks/useFormattedDate";
import { SectionTitle } from "../../components/SectionTitle";
import { SortableList } from "../../components/SortableList";
import { AddTalentPopover } from "../../components/AddTalentPopover";
import { TalentData, TalentItem, TalentItemSkeleton } from "./TalentItem";
import { useAuthFetcher } from "../../hooks/useAuthFetcher";

export interface MyoshiListProps {
    className?: string;
    talents: TalentData[];
    onChange?: () => void;
}

export interface TalentSimpleData {
    id: number;
    nameJp: string;
    nameEn: string;
    icon: string;
}

export const DummyMyoshiList = ({ className }: { className?: string }) => {
    const { login } = useAuthFetcher();
    return (
        <div className="relative ">
            <div className={clsx("w-64 p-2 rounded-lg bg-gray-100 select-none", "dark:bg-gray-900", className)}>
                <div className="m-1.5 flex gap-3">
                    <SectionTitle
                        className="flex-grow"
                        icon={<FaHeart />}
                        bgGradient="from-pink-500 to-rose-400 dark:from-pink-600 dark:to-rose-500"
                    >
                        <Trans i18nKey="talent_list.myoshi" />
                    </SectionTitle>
                </div>
                <div className=" flex p-1.5">
                    <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gray-300 dark:bg-gray-700"></div>
                    <div className=" flex-grow ml-3 min-w-0 flex flex-col">
                        <div className=" w-20 h-4 mt-[2px] rounded bg-gray-300 dark:bg-gray-700"></div>
                        <div className=" w-36 h-3 mt-[6px] rounded bg-gray-300 dark:bg-gray-700"></div>
                    </div>
                </div>
            </div>
            <div
                className={clsx(
                    " absolute w-full h-full top-0 left-0 flex items-center justify-center rounded-lg text-xs font-bold",
                    "bg-gray-100/70 text-gray-800",
                    "dark:bg-gray-900/70 dark:text-gray-200"
                )}
            >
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
            </div>
        </div>
    );
};

export const MyoshiList = ({ className, talents, onChange }: MyoshiListProps) => {
    const { t, i18n } = useTranslation();
    const isJP = i18n.language === "ja";
    const [myoshi, setMyoshi] = useState<TalentSimpleData[]>([]);

    const formateDate = useFormattedDate();
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (isEditing) {
            setMyoshi(talents ?? []);
        }
    }, [isEditing, talents]);

    const handleChangeSort = (itemIds: number[]) => {
        const newMyoshi = itemIds.map((id) => myoshi.find((t) => t.id === id)!);
        setMyoshi(newMyoshi);
    };

    const handleAddTalent = async (talentId: number) => {
        const talent = await fetch(`/api/talents/${talentId}`).then((res) => res.json());
        setMyoshi((old) => [...old, talent as Talent]);
    };

    const handleDeleteTalent = (talentId: number) => {
        setMyoshi((old) => old.filter((t) => t.id !== talentId));
    };

    const handleSave = async () => {
        const res = await fetch("/api/users/@me/favorite-talents", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ talentId: myoshi.map((t) => t.id).join(",") }),
        });
        if (res.ok) {
            setIsEditing(false);
            if (onChange) {
                onChange();
            }
        }
    };

    return (
        <div className={clsx("w-64 p-2 rounded-lg bg-gray-100 dark:bg-gray-900", className)}>
            <div className="m-1.5 flex gap-3">
                <SectionTitle
                    className="flex-grow"
                    icon={<FaHeart />}
                    bgGradient="from-pink-500 to-rose-400 dark:from-pink-600 dark:to-rose-500"
                >
                    <div className=" flex items-center justify-between">
                        <Trans i18nKey="talent_list.myoshi" />
                        {!isEditing && (
                            <button
                                className=" hover:underline text-xs font-semibold text-white/95"
                                onClick={() => setIsEditing(true)}
                            >
                                <Trans i18nKey="button_text.edit" />
                            </button>
                        )}
                    </div>
                </SectionTitle>
            </div>
            <div className=" mt-1.5">
                <div className="flex flex-col">
                    {isEditing ? (
                        <>
                            <SortableList
                                items={
                                    myoshi?.map((talent) => ({
                                        id: talent.id.toString(),
                                        component: (
                                            <TalentItem
                                                key={talent.id}
                                                id={talent.id}
                                                name={isJP ? talent.nameJp : talent.nameEn}
                                                icon={talent.icon}
                                                message={""}
                                                status={"offline"}
                                                url={""}
                                                isEditing
                                                onDeleted={() => handleDeleteTalent(talent.id)}
                                            />
                                        ),
                                    })) ?? []
                                }
                                onChange={(newItems) => {
                                    const idList = newItems.map((i) => parseInt(i.id));
                                    handleChangeSort(idList);
                                }}
                            />
                            <div className=" mt-2 flex gap-2">
                                <AddTalentPopover
                                    className="flex-1 flex items-center justify-center gap-1 px-2 py-1 rounded-lg font-bold text-xs text-gray-700 bg-white hover:text-gray-500 transition-colors duration-100 shadow-sm"
                                    onSelected={handleAddTalent}
                                    onClose={() => {}}
                                >
                                    <span>
                                        <FaPlus />
                                    </span>
                                    <span>
                                        <Trans i18nKey="button_text.add" />
                                    </span>
                                </AddTalentPopover>
                                <button
                                    className=" flex-1 flex items-center justify-center gap-1 px-2 py-1 rounded-lg font-bold text-xs text-white bg-green-500 hover:bg-green-400 transition-colors duration-100 shadow-sm"
                                    onClick={handleSave}
                                >
                                    <span>
                                        <FaCheck />
                                    </span>
                                    <span>
                                        <Trans i18nKey="button_text.complete" />
                                    </span>
                                </button>
                            </div>
                        </>
                    ) : talents.length > 0 ? (
                        talents.map((talent, i) => (
                            <TalentItem
                                key={i}
                                id={talent.id}
                                name={isJP ? talent.nameJp : talent.nameEn}
                                icon={talent.icon}
                                message={
                                    talent.isLive
                                        ? talent.programTitle || ""
                                        : talent.colabo?.isLive
                                        ? talent.colabo?.title || ""
                                        : talent.scheduledAt
                                        ? t("video_info.scheduled_stream", {
                                              value: formateDate(new Date(talent.scheduledAt), "short"),
                                          })
                                        : talent.colabo?.scheduledAt
                                        ? t("video_info.scheduled_colabo", {
                                              value: formateDate(new Date(talent.colabo?.scheduledAt), "short"),
                                          })
                                        : undefined
                                }
                                status={talent.isLive ? "live" : talent.colabo?.isLive ? "online" : "offline"}
                                url={talent.url}
                            />
                        ))
                    ) : (
                        <button
                            className={clsx(
                                " m-1.5 border-2 border-dashed rounded-lg p-2 text-center text-xs/5",
                                "border-gray-300 text-gray-500 hover:bg-gray-50",
                                "dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-950"
                            )}
                            onClick={() => setIsEditing(true)}
                        >
                            あなたの推しを追加しましょう！
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export const MyoshiListSkeleton = ({ className }: { className?: string }) => {
    return (
        <div className={clsx("w-64 p-2 rounded-lg bg-gray-100 dark:bg-gray-900", className)}>
            <div className="m-1.5 flex gap-3">
                <SectionTitle
                    className="flex-grow"
                    icon={<FaHeart />}
                    bgGradient="from-pink-500 to-rose-400 dark:from-pink-600 dark:to-rose-500"
                >
                    <div className=" flex items-center justify-between">
                        <Trans i18nKey="talent_list.myoshi" />
                    </div>
                </SectionTitle>
            </div>
            <div className=" mt-1.5">
                <div className="flex flex-col">
                    {[...Array(3)].map((_, i) => (
                        <TalentItemSkeleton key={i} />
                    ))}
                </div>
            </div>
        </div>
    );
};
