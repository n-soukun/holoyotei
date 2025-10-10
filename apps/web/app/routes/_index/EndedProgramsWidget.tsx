import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { MdVideoLibrary } from "react-icons/md";

import { SectionTitle } from "../../components/SectionTitle";
import { VideoItem, WideVideoItemSkeleton } from "../../components/VideoItem";
import { Program, Talent } from "@holoyotei/db";

export interface EndedProgramsWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
    programs: (Program & { talent: Talent | null })[];
}

export const EndedProgramsWidget = ({ programs, className, ...props }: EndedProgramsWidgetProps) => {
    const { t, i18n } = useTranslation();
    return (
        <div className={clsx("p-3.5 rounded-lg overflow-hidden bg-gray-100 dark:bg-zinc-900", className)} {...props}>
            <SectionTitle
                icon={<MdVideoLibrary />}
                bgGradient="from-orange-500 to-amber-400 dark:from-orange-600 dark:to-amber-500"
            >
                {t("feed.archives")}
            </SectionTitle>
            <div className=" mt-3.5 h-[500px] grid grid-cols-1 auto-rows-fr gap-4">
                {programs.map((program, i) => (
                    <VideoItem
                        key={i}
                        className=" h-20"
                        size="wide"
                        lineClamp="1"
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
                        topicId={program.topicId}
                    />
                ))}
            </div>
        </div>
    );
};

export const EndedProgramsWidgetSkeleton = ({ className }: { className?: string }) => {
    const { t } = useTranslation();
    return (
        <div className={clsx("p-3.5 bg-gray-100 dark:bg-zinc-900 rounded-lg overflow-hidden", className)}>
            <SectionTitle
                icon={<MdVideoLibrary />}
                bgGradient="from-orange-500 to-amber-400 dark:from-orange-600 dark:to-amber-500"
            >
                {t("feed.archives")}
            </SectionTitle>
            <div className=" mt-3.5 h-[500px] grid grid-cols-1 auto-rows-fr gap-4">
                {[...Array(5)].map((_, i) => (
                    <WideVideoItemSkeleton key={i} className=" h-20" lineClamp="1" />
                ))}
            </div>
        </div>
    );
};
