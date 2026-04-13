import { useTranslation } from "react-i18next";
import { IoPlay } from "react-icons/io5";

import { SectionTitle } from "../../components/SectionTitle";
import { TallVideoItemSkeleton, VideoItem } from "../../components/VideoItem";
import type { Program, Talent } from "@holoyotei/db";
import { cn } from "~/lib/utils";

export interface LiveProgramsWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
    programs: (Program & { talent: Talent | null })[];
    userId?: string | null;
}

export const LiveProgramsWidget = ({ programs, userId, className, ...props }: LiveProgramsWidgetProps) => {
    const { t, i18n } = useTranslation();
    return (
        <div className={className} {...props}>
            <SectionTitle
                size={"lg"}
                icon={<IoPlay />}
                iconColor="text-rose-600 dark:text-rose-500"
                bgGradient=" from-rose-600 to-red-500 dark:from-rose-500 dark:to-red-400"
            >
                {t("feed.live")}
            </SectionTitle>
            {programs.length > 0 ? (
                <div className={cn("mt-3 grid 2xl:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-3")}>
                    {programs.map((program, i) => (
                        <VideoItem
                            key={i}
                            id={program.id}
                            className="mb-3"
                            size="tall"
                            url={program.url}
                            title={program.title}
                            thumbnail={program.thumbnail}
                            talentId={program.talent?.id || 0}
                            talentName={
                                i18n.language === "ja" ? (program.talent?.nameJp ?? "") : (program.talent?.nameEn ?? "")
                            }
                            talentIcon={program.talent?.icon ?? ""}
                            youtubeChannelUrl={program.talent?.youtubeChannelUrl}
                            scheduledStartTime={new Date(program.scheduledStartTime)}
                            actualStartTime={program.actualStartTime ? new Date(program.actualStartTime) : null}
                            actualEndTime={program.actualEndTime ? new Date(program.actualEndTime) : null}
                            viewers={program.concurrentViewers || program.viewCount || 0}
                            duration={program.duration ?? undefined}
                            isEmbeddable={program.isEmbeddable}
                            topicId={program.topicId}
                            userId={userId}
                        />
                    ))}
                </div>
            ) : (
                <div className=" mt-4 p-4 flex border border-gray-200 bg-gray-50 dark:bg-zinc-900 dark:border-zinc-800 rounded-lg">
                    <div className=" m-auto text-gray-500 dark:text-zinc-500 text-sm font-bold">{t("no_live")}</div>
                </div>
            )}
        </div>
    );
};

export const LiveProgramsWidgetSkeleton = ({ className }: { className?: string }) => {
    const { t } = useTranslation();
    return (
        <div className={className}>
            <SectionTitle
                icon={<IoPlay />}
                iconColor="text-rose-600 dark:text-rose-500"
                bgGradient=" from-rose-600 to-red-500 dark:from-rose-500 dark:to-red-400"
            >
                {t("feed.live")}
            </SectionTitle>
            <div className=" mt-3 grid 2xl:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-3">
                {[...Array(4)].map((_, i) => (
                    <TallVideoItemSkeleton key={i} />
                ))}
            </div>
        </div>
    );
};
