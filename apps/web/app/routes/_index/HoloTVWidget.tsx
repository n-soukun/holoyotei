import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { MouseEventHandler, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import ReactPlayer from "react-player";
import { useRevalidator } from "react-router";

import { holoTvAtom, holoTvPlayingAtom, holoTvProgramAtom } from "../../atoms/holotv.atom";
import type { Program, Talent } from "@holoyotei/db";
import { IoAlertCircle, IoNotifications, IoNotificationsOutline } from "react-icons/io5";
import { DateText } from "../../components/DateText";
import { useWebPushSubscriber } from "../../hooks/useWebPushSubscriber";
import { useHover } from "../../hooks/useHover";
import { MiniSpinner } from "../../components/MiniSpinner";
import { TalentHoverCard } from "~/components/TalentHoverCard";

type ProgramWithTalent = Program & { talent: Talent | null };

export interface HoloTVWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
    defaultProgram?: ProgramWithTalent;
}

const isClient = typeof document !== "undefined";

export interface NoticeButtonProps {
    className?: string;
    topicId: string;
}

const NoticeButton = (props: NoticeButtonProps) => {
    const { status, setSubscription, reset } = useWebPushSubscriber(props.topicId);
    const noticeButtonRef = useRef<HTMLButtonElement>(null);

    const noticeButtonHover = useHover(noticeButtonRef);

    const subStatus = status.subscription;
    const reqStatus = status.request;

    useEffect(() => {
        if (!noticeButtonHover && (reqStatus === "success" || reqStatus === "error")) {
            setTimeout(() => {
                reset();
            }, 200);
        }
    }, [noticeButtonHover, reset, reqStatus]);

    const handleClick: MouseEventHandler = (e) => {
        e.stopPropagation();
        e.preventDefault();
        if (status.subscription === "subscribed") {
            setSubscription("unsubscribe");
        } else {
            setSubscription("subscribe");
        }
    };

    return (
        <button
            ref={noticeButtonRef}
            className={clsx(
                "flex items-center p-2 rounded-lg bg-white text-gray-950 opacity-90 transition-opacity duration-200",
                "hover:opacity-100",
                props.className,
                subStatus === "invalid" && "hidden",
                reqStatus === "error" && "bg-red-500 hover:bg-red-500"
            )}
            onClick={handleClick}
        >
            {reqStatus === "error" ? (
                <IoAlertCircle />
            ) : reqStatus === "pending" ? (
                <MiniSpinner size="sm" color="black" />
            ) : subStatus === "subscribed" ? (
                <IoNotifications />
            ) : (
                <IoNotificationsOutline />
            )}
            <div className=" mx-2 text-sm/4 font-semibold">
                {reqStatus === "error" ? "エラー" : subStatus === "subscribed" ? "登録済み" : "通知を受け取る"}
            </div>
        </button>
    );
};

export interface ScheduledProgramWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
    program: ProgramWithTalent;
}

export const ScheduledProgramWidget = ({ className, program, ...props }: ScheduledProgramWidgetProps) => {
    const [now, setNow] = useState(new Date());

    const revalidator = useRevalidator();
    useEffect(() => {
        const interval = setInterval(() => {
            setNow(new Date());
            //開始予定時刻になったら更新
            if (program.scheduledStartTime <= now) {
                revalidator.revalidate();
            }
        }, 1000);
        return () => clearInterval(interval);
    }, [now, program.scheduledStartTime, revalidator]);

    const handleClickChannel: MouseEventHandler = (e) => {
        if (program.talent?.youtubeChannelUrl) {
            e.stopPropagation();
            e.preventDefault();
            window.open(program.talent.youtubeChannelUrl, "_blank", "noreferrer");
        }
    };

    return (
        <div
            className={clsx(" relative w-full h-full bg-gray-200 flex items-center justify-center", className)}
            {...props}
        >
            <a href={program.url} target="_blank" rel="noopener noreferrer">
                <img
                    src={`http://img.youtube.com/vi/${program.url.split("=")[1] ?? ""}/maxresdefault.jpg`}
                    alt="thumbnail"
                    className="w-full h-full object-cover"
                />
            </a>
            <div className=" absolute bottom-0 left-0 w-full p-4 pt-8 bg-linear-to-t from-black/70 via-black/40 via-70% to-transparent">
                <a
                    className=" text-white font-bold line-clamp-1"
                    href={program.url}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    {program.title}
                </a>
                <div className=" mt-2 flex flex-wrap lg:justify-start justify-end gap-2 text-white ">
                    <div className="grow">
                        <div className=" w-fit flex items-center space-x-2">
                            <TalentHoverCard talentId={program.talent?.id || 0}>
                                <img
                                    src={program.talent?.icon}
                                    alt="talents icon"
                                    className=" w-9 h-9 rounded-full"
                                    onClick={handleClickChannel}
                                />
                            </TalentHoverCard>
                            <div className=" text-sm" onClick={handleClickChannel}>
                                {program.talent?.nameJp}
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div>
                            {program.scheduledStartTime.getTime() - now.getTime() < 60_000 ? (
                                <span className=" text-sm">まもなく配信開始</span>
                            ) : (
                                <>
                                    <span className=" font-semibold">
                                        <DateText date={program.scheduledStartTime} type="relative" />
                                    </span>
                                    <span className=" text-sm">に配信予定</span>
                                </>
                            )}
                        </div>
                        <NoticeButton topicId={program.topicId ?? ""} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export const HoloTVWidget = ({ className, defaultProgram, ...props }: HoloTVWidgetProps) => {
    const holoTvState = useAtomValue(holoTvAtom);
    const setHoloTvProgram = useSetAtom(holoTvProgramAtom);
    const [playling, setPlaying] = useAtom(holoTvPlayingAtom);

    useEffect(() => {
        if (holoTvState.program?.url !== defaultProgram?.url && playling === false) {
            setHoloTvProgram(defaultProgram ?? null);
        }
    }, [defaultProgram, setHoloTvProgram, playling, holoTvState.program]);

    return (
        <div className={clsx("aspect-video lg:rounded-2xl overflow-hidden", className)} {...props}>
            {holoTvState.program && holoTvState.program.scheduledStartTime > new Date() ? (
                <ScheduledProgramWidget program={holoTvState.program} />
            ) : isClient ? (
                <ReactPlayer
                    url={holoTvState.program?.url}
                    controls
                    width="100%"
                    height="100%"
                    muted
                    playing={playling}
                    config={{
                        youtube: {
                            onUnstarted: () => {
                                setPlaying(false);
                            },
                        },
                    }}
                    pip={true}
                    stopOnUnmount={false}
                    onReady={() => setPlaying(true)}
                    onEnded={() => setPlaying(false)}
                    onPause={() => setPlaying(false)}
                    onPlay={() => setPlaying(true)}
                />
            ) : (
                <div className=" w-full h-full bg-gray-200"></div>
            )}
        </div>
    );
};

export const HoloTVWidgetSkeleton = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
    return (
        <div className={clsx("aspect-video lg:rounded-2xl overflow-hidden", className)} {...props}>
            <div className=" w-full h-full bg-gray-200 dark:bg-zinc-800"></div>
        </div>
    );
};
