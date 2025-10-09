import { useState } from "react";
import useSWR from "swr";
import { FaPlay } from "react-icons/fa";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "./ui/hover-card";
import { fetcher } from "../utils/fetcher";
import { LoaderData as TalentLoaderData } from "../routes/api.talents.$id";
import clsx from "clsx";
import { DateText } from "./DateText";
import { useTranslation } from "react-i18next";
import { FadeInImage } from "./FadeInImage";

export interface TalentHoverCardProps {
    className?: string;
    children: React.ReactNode;
    talentId: number;
}

export const TalentHoverCard = ({ className, talentId, children }: TalentHoverCardProps) => {
    const { t } = useTranslation();
    const [enable, setEnable] = useState(false);
    const { data, error, isLoading } = useSWR<TalentLoaderData>(enable ? "/api/talents/" + talentId : null, fetcher);

    const handleOpenChange = (newOpen: boolean) => {
        if (newOpen) {
            setEnable(true);
        } else {
            setTimeout(() => {
                setEnable(false);
            }, 1000);
        }
    };

    return (
        <HoverCard onOpenChange={handleOpenChange}>
            <HoverCardTrigger className={className}>{children}</HoverCardTrigger>
            <HoverCardContent className=" p-0 border-none rounded-lg overflow-hidden">
                {error ? (
                    <div className=" p-2">
                        <div className=" p-4 bg-red-50 text-red-500 text-sm font-bold">{t("error.any")}</div>
                    </div>
                ) : isLoading || !data ? (
                    <div>
                        <div className=" relative">
                            <div className=" h-16 bg-gray-200 animate-pulse"></div>
                            <div className=" absolute left-4 top-8 w-16 h-16 rounded-full border-4 border-white bg-white">
                                <div className=" w-14 h-14 rounded-full bg-gray-200 animate-pulse"></div>
                            </div>
                        </div>
                        <div className=" mt-8 p-4">
                            <div>
                                <div className=" my-0.5 h-6 w-24 animate-pulse bg-gray-200 rounded"></div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div>
                        <div className=" relative">
                            <div className=" h-16 bg-gray-200">
                                {data.banner && (
                                    <FadeInImage
                                        src={data.banner}
                                        alt="Banner image"
                                        className="w-full h-full object-cover"
                                    />
                                    // <img src={data.banner} alt="Banner image" className="w-full h-full object-cover" />
                                )}
                            </div>
                            <div className=" absolute left-4 top-8 w-16 h-16 rounded-full border-4 border-white">
                                <img
                                    className="w-full h-full object-cover rounded-full"
                                    src={data.icon}
                                    alt="Avatar image"
                                />
                                {data.status > 0 && (
                                    <div
                                        className={clsx(
                                            "absolute -right-1 -bottom-1 w-4 h-4 rounded-full border-4 border-white box-content",
                                            data.status === 1 && "bg-green-500",
                                            data.status === 2 && "bg-red-500"
                                        )}
                                    ></div>
                                )}
                            </div>
                        </div>
                        <div className=" mt-8 p-4">
                            <div>
                                <div className=" text-lg text-gray-900 font-bold">{data.name}</div>
                            </div>
                            {data.latestProgram && (
                                <div className=" mt-4">
                                    {data.status === 2 ? (
                                        <div className=" flex text-red-500 text-xs font-bold">
                                            {t("talent_info.currently_streaming")}
                                        </div>
                                    ) : data.status === 1 ? (
                                        <div className=" flex text-green-500 text-xs font-bold">
                                            {t("talent_info.currently_appearing")}
                                        </div>
                                    ) : (
                                        <div className=" flex text-gray-700 text-xs font-bold">
                                            {t("talent_info.up_next")}
                                        </div>
                                    )}
                                    <div className=" mt-2 flex items-center bg-gray-100 rounded-lg overflow-hidden">
                                        <div className=" group flex-shrink-0 relative w-20 h-20 overflow-hidden">
                                            <img
                                                src={data.latestProgram.thumbnail}
                                                className=" w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                                alt="Thumbnail image"
                                            />
                                            {data.latestProgram.actualStartTime !== null && (
                                                <div className=" absolute inset-0 flex items-center justify-center bg-black bg-opacity-25">
                                                    <div className=" p-2 bg-white/50 rounded-full">
                                                        <FaPlay className=" text-white" />
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                        <div className=" p-2">
                                            <div className=" font-semibold text-sm text-gray-900 line-clamp-2">
                                                {data.latestProgram.title}
                                            </div>
                                            <div className=" mt-2 text-xs text-gray-700">
                                                <DateText
                                                    date={new Date(data.latestProgram.scheduledStartTime)}
                                                    type="relative"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </HoverCardContent>
        </HoverCard>
    );
};
