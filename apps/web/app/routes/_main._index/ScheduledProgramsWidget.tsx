import { useTranslation } from "react-i18next";
import { FaClock } from "react-icons/fa";

import { SectionTitle } from "../../components/SectionTitle";
import { TallVideoItemSkeleton, VideoItem } from "../../components/VideoItem";
import type { Program, Talent } from "@holoyotei/db";

export interface ScheduledProgramsWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
    programs: (Program & { talent: Talent | null })[];
    userId?: string | null;
}

export const ScheduledProgramsWidget = ({ programs, userId, className, ...props }: ScheduledProgramsWidgetProps) => {
    const { t, i18n } = useTranslation();
    return (
        <div className={className} {...props}>
            <SectionTitle
                size={"lg"}
                icon={<FaClock />}
                iconColor="text-indigo-600 dark:text-indigo-500"
                bgGradient="from-indigo-600 to-sky-500 dark:from-indigo-500 dark:to-sky-400"
            >
                {t("feed.scheduled")}
            </SectionTitle>
            <div className=" mt-3 grid 2xl:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-3">
                {programs.map((program, i) => (
                    <VideoItem
                        key={i}
                        className="mb-3"
                        size="tall"
                        id={program.id}
                        url={program.url}
                        title={program.title}
                        thumbnail={program.thumbnail}
                        talentId={program.talent?.id || 0}
                        talentName={
                            i18n.language === "ja" ? program.talent?.nameJp ?? "" : program.talent?.nameEn ?? ""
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
        </div>
    );
};

export const ScheduledProgramsWidgetSkeleton = ({ className }: { className?: string }) => {
    const { t } = useTranslation();
    return (
        <div className={className}>
            <SectionTitle
                icon={<FaClock />}
                iconColor="text-indigo-600 dark:text-indigo-500"
                bgGradient="from-indigo-600 to-sky-500 dark:from-indigo-500 dark:to-sky-400"
            >
                {t("feed.scheduled")}
            </SectionTitle>
            <div className=" mt-3 grid 2xl:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-3">
                {[...Array(4)].map((_, i) => (
                    <TallVideoItemSkeleton key={i} />
                ))}
            </div>
        </div>
    );
};
