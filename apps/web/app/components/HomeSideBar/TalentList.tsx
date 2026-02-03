import { Trans, useTranslation } from "react-i18next";
import { FaStar } from "react-icons/fa";
import { clsx } from "clsx";
import { SectionTitle } from "../../components/SectionTitle";
import { useFormattedDate } from "../../hooks/useFormattedDate";
import { TalentData, TalentItem, TalentItemSkeleton } from "./TalentItem";

export interface TalentListProps {
    className?: string;
    talents: TalentData[];
    open?: boolean;
}

export const TalentList = ({ className, talents, open = true }: TalentListProps) => {
    const { t, i18n } = useTranslation();
    const isJP = i18n.language === "ja";

    const formateDate = useFormattedDate();

    return (
        <div
            className={clsx(
                "w-64 rounded-2xl lg:bg-gray-100 lg:dark:bg-zinc-900 transition-[width,padding] duration-100 ease-in-out",
                !open && "w-[60px] overflow-hidden",
                className
            )}
        >
            <div className={clsx(" py-2  border-b", open ? "px-3.5" : "px-5")}>
                <SectionTitle
                    open={open}
                    icon={<FaStar />}
                    iconColor="text-sky-600 dark:text-sky-500"
                    bgGradient="from-sky-600 to-blue-500 dark:from-sky-500 dark:to-blue-400"
                >
                    <Trans i18nKey="talent_list.recommend" />
                </SectionTitle>
            </div>
            <div className={clsx("py-2", open ? " px-2" : " px-1.5")}>
                <div className="flex flex-col">
                    {talents.map((talent) => (
                        <TalentItem
                            key={talent.id}
                            id={talent.id}
                            name={isJP ? talent.nameJp : talent.nameEn}
                            icon={talent.icon}
                            message={
                                talent.isLive
                                    ? talent.programTitle || ""
                                    : talent.scheduledAt
                                    ? t("video_info.scheduled_stream", {
                                          value: formateDate(new Date(talent.scheduledAt), "short"),
                                      })
                                    : undefined
                            }
                            status={talent.isLive ? "live" : "offline"}
                            url={talent.url}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export const TalentListSkeleton = ({ className }: { className?: string }) => {
    return (
        <div className={clsx("w-64 rounded-2xl lg:bg-gray-100 lg:dark:bg-zinc-900", className)}>
            <div className="py-2  border-b px-3.5">
                <SectionTitle
                    icon={<FaStar />}
                    iconColor="text-sky-600 dark:text-sky-500"
                    bgGradient="from-sky-600 to-blue-500 dark:from-sky-500 dark:to-blue-400"
                >
                    <Trans i18nKey="talent_list.recommend" />
                </SectionTitle>
            </div>
            <div className=" p-2">
                <div className="flex flex-col">
                    {[...Array(12)].map((_, i) => (
                        <TalentItemSkeleton key={i} />
                    ))}
                </div>
            </div>
        </div>
    );
};
