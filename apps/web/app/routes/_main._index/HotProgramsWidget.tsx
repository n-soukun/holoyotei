import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { VideoItem, WideVideoItemSkeleton } from "../../components/VideoItem";
import type { Program, Talent } from "@holoyotei/db";
import React from "react";
import { TabList, TabListSkeleton } from "~/components/TabList";
import { ChatWidget } from "./ChatWidget";
import { useHoloTV } from "~/hooks/useHoloTV";
import { useAtom } from "jotai";
import { activeTabAtom } from "~/atoms/layout.atom";

export interface HotProgramsWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
    programs: (Program & { talent: Talent | null })[];
    userId?: string | null;
    maxHeight?: string;
}

export const HotProgramsWidget = ({ programs, userId, className, maxHeight, ...props }: HotProgramsWidgetProps) => {
    const { t, i18n } = useTranslation();
    const [activeTab, setActiveTab] = useAtom(activeTabAtom);
    const { program: holoTvProgram } = useHoloTV();

    const TabItems = [{ title: t("tab_text.recomend_programs"), key: "recommended" }];

    let showChatTab = false;
    if (holoTvProgram && holoTvProgram.status === 1 && holoTvProgram.platform === "YouTube") {
        showChatTab = true;
        TabItems.push({ title: t("tab_text.show_chat"), key: "chat" });
    }

    return (
        <div className="flex flex-col max-w-[480px]">
            <TabList tabs={TabItems} activeTabKey={activeTab} onTabClick={setActiveTab} className=" mb-4" />
            {activeTab === "chat" && showChatTab ? (
                <ChatWidget videoId={holoTvProgram!.videoId} className=" grow" height={maxHeight ?? "470px"} />
            ) : (
                <div className={clsx(" grid grid-cols-1 auto-rows-fr gap-4 h-[360px]", className)} {...props}>
                    {programs.slice(0, 3).map((program, i) => (
                        <VideoItem
                            key={i}
                            id={program.id}
                            size="wide"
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
            )}
        </div>
    );
};

export const HotProgramsWidgetSkeleton = ({ className }: { className?: string }) => {
    return (
        <div className="flex flex-col max-w-[480px]">
            <TabListSkeleton length={2} className=" mb-4" />
            <div className={clsx(" grid grid-cols-1 auto-rows-fr gap-4 h-[360px]", className)}>
                {[1, 2, 3].map((i) => (
                    <WideVideoItemSkeleton key={i} lineClamp="2" />
                ))}
            </div>
        </div>
    );
};
