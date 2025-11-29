import { useLayoutEffect, useState } from "react";
import { Thumbnail } from "./thumbnail";
import { apiClient } from "@/lib/api-client";
import { useFormattedNumber } from "@/hooks/useFormattedNumber";
import { useFormattedDate } from "@/hooks/useFormattedDate";
import { Skeleton } from "./ui/skeleton";

export interface ProgramData {
    id: string;
    title: string;
    url: string;
    thumbnail: string;
    status: number;
    duration?: number;
    concurrentViewers?: number;
    scheduledStartTime: string;
    talentId: number | null;
}

export interface TalentData {
    id: number;
    nameJp: string;
    nameEn: string | null;
    icon: string;
}

export function ProgramItem({ program }: { program: ProgramData }) {
    const [talent, setTalent] = useState<TalentData>({
        id: 0,
        nameJp: "",
        nameEn: "",
        icon: "",
    });
    const formatNumber = useFormattedNumber();
    const formatDate = useFormattedDate();

    useLayoutEffect(() => {
        const fetchTalent = async (talentId: number) => {
            try {
                const { data, error } = await apiClient.GET("/rest/v1/talents/{id}", {
                    params: {
                        path: {
                            id: talentId,
                        },
                    },
                });
                if (!error) {
                    setTalent(data);
                }
            } catch (error) {
                console.error("Failed to fetch talent data:", error);
            }
        };
        if (program.talentId) {
            fetchTalent(program.talentId);
        }
    }, [program.talentId]);

    let statusMessage = "";
    if (program.concurrentViewers) {
        statusMessage = formatNumber(program.concurrentViewers) + "人が視聴中";
    } else if (program.status === 1) {
        statusMessage = formatDate(new Date(program.scheduledStartTime), "relative") + "に開始";
    } else if (program.status === 0) {
        statusMessage = formatDate(new Date(program.scheduledStartTime), "short") + "に開始";
    }

    return (
        <a href={program.url} className="block">
            <Thumbnail
                url={program.url}
                src={program.thumbnail}
                isLive={program.status === 1}
                isScheduled={program.status === 0}
                duration={program.duration ?? 0}
                className="w-full rounded-t-lg"
            />
            <h2 className="font-semibold text-base/5 line-clamp-2 mt-2">{program.title}</h2>
            <div className="flex items-center mt-2">
                <img
                    src={talent.icon}
                    alt={talent.nameJp}
                    className=" w-8 h-8 rounded-full mr-2 object-cover"
                    onError={(e) => {
                        e.currentTarget.style.display = "none";
                    }}
                />
                <div className="text-xs/4 text-zinc-700 dark:text-zinc-300">
                    <div>{talent.nameJp}</div>
                    {statusMessage && <div>{statusMessage}</div>}
                </div>
            </div>
        </a>
    );
}

export function ProgramItemSkeleton() {
    return (
        <div>
            <Skeleton className="w-full aspect-video rounded-t-lg" />
            <Skeleton className="h-4 w-full mt-2 rounded" />
            <Skeleton className="h-4 w-2/3 mt-2 rounded" />
            <div className="flex items-center mt-2">
                <Skeleton className="w-8 h-8 rounded-full mr-2" />
                <div className="flex-1">
                    <Skeleton className="h-3 w-1/2 rounded" />
                    <Skeleton className="h-3 w-1/3 mt-1 rounded" />
                </div>
            </div>
        </div>
    );
}
