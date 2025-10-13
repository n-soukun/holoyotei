import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { useAtomValue, useSetAtom } from "jotai";
import * as Spinner from "react-loader-spinner";
import { MdLiveTv } from "react-icons/md";
import ReactPlayer from "react-player";

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { DateText } from "./DateText";
import { TimeText } from "./TimeText";
import { holoTvAtom, holoTvPlayingAtom, holoTvProgramAtom } from "~/atoms/holotv.atom";
import { useFormattedDate } from "~/hooks/useFormattedDate";
import { useFormattedNumber } from "~/hooks/useFormattedNumber";
import { useEffect, useRef, useState, MouseEventHandler } from "react";
import { useHover } from "~/hooks/useHover";
import { useWebPushSubscriber } from "~/hooks/useWebPushSubscriber";
import {
    IoAlertCircle,
    IoEllipsisVertical,
    IoNotifications,
    IoNotificationsOutline,
    IoArrowRedoCircleOutline,
    IoPlay,
} from "react-icons/io5";
import { MiniSpinner } from "./MiniSpinner";
import { TalentHoverCard } from "./TalentHoverCard";

import { LoaderData as ProgramsItemLoaderData } from "~/routes/api.programs.$id";
import toast from "react-hot-toast";

export interface BaseVideoItemProps {
    id: number;
    title: string;
    thumbnail: string;
    talentId: number;
    talentName: string;
    talentIcon: string;
    youtubeChannelUrl?: string | null;
    scheduledStartTime: Date;
    actualStartTime: Date | null;
    actualEndTime: Date | null;
    viewers?: number;
    duration?: number;
    className?: string;
    lineClamp?: "1" | "2";
    url: string;
    topicId?: string | null;
}

export interface VideoItemProps extends BaseVideoItemProps {
    size: "tall" | "wide";
}

export interface NoticeButtonProps {
    className?: string;
    topicId: string;
    show: boolean;
}

export const NoticeButton = (props: NoticeButtonProps) => {
    const { t } = useTranslation();
    const { status, setSubscription, reset } = useWebPushSubscriber(props.topicId);
    const noticeButtonRef = useRef<HTMLButtonElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const [textSize, setTextSize] = useState<number | null>(null);

    const noticeButtonHover = useHover(noticeButtonRef);

    const subStatus = status.subscription;
    const reqStatus = status.request;

    useEffect(() => {
        if (subStatus === "invalid") return;
        setTextSize(null);
        const timerId = setTimeout(() => {
            if (textRef.current) {
                const width = textRef.current.getBoundingClientRect().width;
                if (width > 0) {
                    setTextSize(textRef.current.getBoundingClientRect().width);
                }
            }
        }, 250);
        return () => {
            clearTimeout(timerId);
        };
    }, [subStatus, reqStatus]);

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
                "absolute bottom-1 right-1 flex items-center p-1 bg-black/75 rounded text-white font-bold opacity-0 transition duration-200 ease-in-out",
                "group-hover:opacity-100",
                "hover:bg-black/90",
                props.show || reqStatus === "pending" ? "opacity-100" : "opacity-0",
                props.className,
                subStatus === "invalid" && "hidden",
                reqStatus === "error" && "bg-red-500 hover:bg-red-500"
            )}
            onClick={handleClick}
            tabIndex={-1}
        >
            {reqStatus === "error" ? (
                <IoAlertCircle />
            ) : reqStatus === "pending" ? (
                <MiniSpinner size="sm" />
            ) : subStatus === "subscribed" ? (
                <IoNotifications />
            ) : (
                <IoNotificationsOutline />
            )}
            <div
                ref={textRef}
                className=" text-nowrap text-xs font-normal overflow-hidden transition-all duration-100 ease-in-out"
                style={{
                    width: textSize !== null ? (noticeButtonHover ? `${textSize}px` : "0px") : "fit-content",
                }}
            >
                <span className="px-1">
                    {reqStatus === "error"
                        ? t("error.word")
                        : subStatus === "subscribed"
                        ? t("video_info.notification_subscribed")
                        : t("video_info.subscribe_notification")}
                </span>
            </div>
        </button>
    );
};

export interface PreviewProps {
    url: string;
    children: React.ReactNode;
}

export const Preview = (props: PreviewProps) => {
    // ホバーしたらプレビューを表示する
    const ref = useRef<HTMLDivElement>(null);
    const hover = useHover(ref);
    const [showPlayer, setShowPlayer] = useState(false);
    const [playerReady, setPlayerReady] = useState(false);

    useEffect(() => {
        let timerId: NodeJS.Timeout;
        if (hover) {
            timerId = setTimeout(() => {
                setShowPlayer(true);
            }, 500);
        } else {
            setShowPlayer(false);
            setPlayerReady(false);
        }
        return () => {
            clearTimeout(timerId);
        };
    }, [hover]);

    return (
        <div ref={ref} className=" relative w-full h-full">
            {props.children}
            {showPlayer && (
                <div className={clsx(" absolute top-0 left-0 w-full h-full bg-black", !playerReady && "opacity-0")}>
                    <ReactPlayer
                        url={props.url}
                        playing
                        muted
                        width="100%"
                        height="100%"
                        onReady={() => setPlayerReady(true)}
                        onError={() => setPlayerReady(true)}
                        config={{
                            youtube: {
                                playerVars: {
                                    modestbranding: 1,
                                    controls: 0,
                                    disablekb: 1,
                                    fs: 0,
                                    rel: 0,
                                    showinfo: 0,
                                },
                            },
                        }}
                    />
                    <a
                        href={props.url}
                        target="_blank"
                        rel="noreferrer"
                        className=" absolute top-0 left-0 w-full h-full"
                    ></a>
                </div>
            )}
        </div>
    );
};

export interface ThumbnailProps {
    url: string;
    src: string;
    isPlaying?: "playing" | "paused";
    isLive?: boolean;
    isScheduled?: boolean;
    duration?: number;
    className?: string;
    topicId?: string | null;
}

export const Thumbnail = (props: ThumbnailProps) => {
    const { t } = useTranslation();

    const ref = useRef<HTMLDivElement>(null);
    const hover = useHover(ref);

    return (
        <div ref={ref} className=" group">
            <div className={clsx("relative aspect-video rounded-lg overflow-hidden", props.className)}>
                {props.isScheduled ? (
                    <img className=" w-full h-full object-cover" src={props.src} alt="thumbnail" />
                ) : (
                    <Preview url={props.url}>
                        <img className=" w-full h-full object-cover" src={props.src} alt="thumbnail" />
                    </Preview>
                )}
                <div
                    className={clsx(
                        "absolute flex items-center top-0 left-0 bg-black/75 px-2 py-1 rounded-br-lg text-white font-bold transition-opacity duration-200 ease-in-out",
                        " group-hover:opacity-0",
                        props.isPlaying && " bg-linear-to-r from-sky-500 to-blue-600",
                        props.isLive && !props.isPlaying && "bg-red-500"
                    )}
                >
                    {props.isPlaying ? (
                        <>
                            <span className="text-white text-sm/[14px] mr-1" aria-hidden="true">
                                {props.isPlaying === "playing" ? (
                                    <Spinner.Audio
                                        height="14"
                                        width="14"
                                        color="#fff"
                                        ariaLabel="audio-loading"
                                        wrapperStyle={{}}
                                        wrapperClass="wrapper-class"
                                        visible={true}
                                    />
                                ) : (
                                    <div className=" flex px-[1.5px] w-[14px] h-[14px] gap-px items-end">
                                        <div className=" w-full h-px bg-white rounded-sm"></div>
                                        <div className=" w-full h-px bg-white rounded-sm"></div>
                                        <div className=" w-full h-px bg-white rounded-sm"></div>
                                        <div className=" w-full h-px bg-white rounded-sm"></div>
                                    </div>
                                )}
                            </span>
                            <span className="text-xs/[14px]">{t("video_info.playing")}</span>
                        </>
                    ) : props.isLive ? (
                        <>
                            <span className="text-sm/[14px] mr-1" aria-hidden={true}>
                                <MdLiveTv />
                            </span>
                            <span className="text-xs/[14px]">{t("video_info.live")}</span>
                        </>
                    ) : props.isScheduled ? (
                        <span className="text-xs/[14px]">{t("video_info.upcoming")}</span>
                    ) : props.duration ? (
                        <>
                            <span className="text-xs/[14px]">
                                <TimeText sec={props.duration} />
                            </span>
                        </>
                    ) : null}
                </div>
                {props.isScheduled && props.topicId && <NoticeButton topicId={props.topicId} show={hover} />}
            </div>
        </div>
    );
};

interface VideoDropdownProps {
    programId: number;
    url: string;
    topicId?: string | null;
    notifyShow: boolean;
    isLive: boolean;
}

const VideoDropdown = (props: VideoDropdownProps) => {
    const { status, setSubscription } = useWebPushSubscriber(props.topicId ?? "");

    const setHoloTvProgram = useSetAtom(holoTvProgramAtom);

    const handleClickNewTab: MouseEventHandler = (e) => {
        e.stopPropagation();
        // 新しいタブで開く
        window.open(props.url, "_blank", "noopener,noreferrer");
    };

    const handleClickNotify: MouseEventHandler = (e) => {
        e.stopPropagation();
        if (status.subscription === "subscribed") {
            setSubscription("unsubscribe");
        } else {
            setSubscription("subscribe");
        }
    };

    const handleClickHoloTv: MouseEventHandler = async (e) => {
        e.stopPropagation();
        const res = await fetch(`/api/programs/${props.programId}`);
        if (!res.ok) {
            toast.error("番組情報の取得に失敗しました");
            return;
        }
        const data = (await res.json()) as ProgramsItemLoaderData;
        setHoloTvProgram(data);

        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    className={clsx(
                        " p-2 rounded-full transition-colors",
                        "hover:bg-gray-200 focus-visible:bg-gray-200",
                        "dark:hover:bg-zinc-800 dark:focus-visible:bg-gray-800",
                        "focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-300"
                    )}
                >
                    <IoEllipsisVertical />
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem className="flex items-center gap-2" onClick={handleClickNewTab}>
                    <IoArrowRedoCircleOutline />
                    新しいタブで開く
                </DropdownMenuItem>
                {props.notifyShow && props.topicId && (
                    <DropdownMenuItem className="flex items-center gap-2" onClick={handleClickNotify}>
                        {status.subscription === "subscribed" ? (
                            <>
                                <IoNotifications />
                                通知をキャンセル
                            </>
                        ) : (
                            <>
                                <IoNotificationsOutline />
                                通知を受け取る
                            </>
                        )}
                    </DropdownMenuItem>
                )}
                {props.isLive && (
                    <DropdownMenuItem className="flex items-center gap-2" onClick={handleClickHoloTv}>
                        <IoPlay />
                        ホロTVで再生する
                    </DropdownMenuItem>
                )}
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export const WideVideoItem = (props: BaseVideoItemProps) => {
    const isLive = props.actualStartTime !== null && !props.actualEndTime;
    const isScheduled = !props.actualStartTime;
    const holoTvState = useAtomValue(holoTvAtom);
    const { t } = useTranslation();
    const getFormattedDate = useFormattedDate();
    const formatNum = useFormattedNumber();
    const lineClamp = props.lineClamp === "1" ? "line-clamp-1" : "line-clamp-2";

    const handleChannelClick: MouseEventHandler = (e) => {
        e.stopPropagation();
        e.preventDefault();
        if (props.youtubeChannelUrl) {
            window.open(props.youtubeChannelUrl, "_blank", "noopener,noreferrer");
        }
    };

    return (
        <div className={`flex gap-3 w-full h-full ${props.className ?? ""}`}>
            <Thumbnail
                className="w-auto h-full"
                src={props.thumbnail}
                url={props.url}
                isPlaying={
                    holoTvState.program?.scheduledStartTime && holoTvState.program?.url === props.url
                        ? holoTvState.isPlaying
                            ? "playing"
                            : "paused"
                        : undefined
                }
                isLive={isLive}
                isScheduled={isScheduled}
                duration={props.duration}
                topicId={props.topicId}
            />
            <div className=" flex flex-col gap-2 w-full">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <TalentHoverCard className="shrink-0" talentId={props.talentId}>
                            <div className=" w-8 h-8 rounded-full overflow-hidden" onClick={handleChannelClick}>
                                <img src={props.talentIcon} alt={props.talentName} />
                            </div>
                        </TalentHoverCard>
                        <div className=" text-sm/[19px]" onClick={handleChannelClick}>
                            {props.talentName}
                        </div>
                    </div>
                    <VideoDropdown
                        programId={props.id}
                        isLive={isLive}
                        notifyShow={isScheduled}
                        url={props.url}
                        topicId={props.topicId}
                    />
                </div>
                <div className={`text-base/5 font-bold ${lineClamp}`}>{props.title}</div>
                <div className="flex text-xs/[14px] text-gray-700 dark:text-zinc-300">
                    <div>
                        {isLive ? (
                            props.viewers && props.viewers > 0 ? (
                                t("video_info.watching_now", {
                                    value: formatNum(props.viewers),
                                })
                            ) : (
                                t("video_info.started_at", {
                                    value: getFormattedDate(props.actualStartTime!, "relative"),
                                })
                            )
                        ) : (
                            <DateText date={props.scheduledStartTime} type="short" />
                        )}
                    </div>
                    <div>
                        ・
                        {isScheduled && props.scheduledStartTime < new Date() ? (
                            t("video_info.starting_soon")
                        ) : (
                            <DateText
                                date={props.actualEndTime ?? props.actualStartTime ?? props.scheduledStartTime}
                                type="relative"
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export const WideVideoItemSkeleton = ({
    className,
    lineClamp,
}: Pick<BaseVideoItemProps, "className" | "lineClamp">) => {
    return (
        <div className={clsx("flex gap-3 w-full h-full animate-pulse", className)}>
            <div className="w-auto h-full aspect-video bg-gray-300 dark:bg-zinc-700 rounded-lg"></div>
            <div className="flex flex-col gap-2 w-full">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-zinc-700"></div>
                    <div className=" w-20 h-4 my-0.5 bg-gray-300 dark:bg-zinc-700 rounded-md"></div>
                </div>
                <div>
                    <div className="w-full h-4 my-0.5 bg-gray-300 dark:bg-zinc-700 rounded-md"></div>
                    {lineClamp === "2" && (
                        <div className="w-3/4 h-4 mt-1 mb-0.5 bg-gray-300 dark:bg-zinc-700 rounded-md"></div>
                    )}
                </div>
                <div className="w-1/2 h-3 my-0.5 bg-gray-300 dark:bg-zinc-700 rounded-md"></div>
            </div>
        </div>
    );
};

export const TallVideoItem = (props: BaseVideoItemProps) => {
    const isLive = props.actualStartTime !== null && !props.actualEndTime;
    const isScheduled = !props.actualStartTime;
    const holoTvState = useAtomValue(holoTvAtom);
    const { t } = useTranslation();
    const getFormattedDate = useFormattedDate();
    const formatNum = useFormattedNumber();

    const handleChannelClick: MouseEventHandler = (e) => {
        e.stopPropagation();
        e.preventDefault();
        if (props.youtubeChannelUrl) {
            window.open(props.youtubeChannelUrl, "_blank", "noopener,noreferrer");
        }
    };

    return (
        <div className={clsx("flex flex-col gap-2", props.className ?? "")}>
            <Thumbnail
                src={props.thumbnail}
                url={props.url}
                isPlaying={
                    holoTvState.program?.scheduledStartTime && holoTvState.program?.url === props.url
                        ? holoTvState.isPlaying
                            ? "playing"
                            : "paused"
                        : undefined
                }
                isLive={isLive}
                isScheduled={isScheduled}
                duration={props.duration}
                topicId={props.topicId}
            />
            <div className=" flex flex-col gap-2">
                <div className=" text-base/5 font-bold line-clamp-2">{props.title}</div>
                <div className="flex items-center justify-between gap-2">
                    <div className="flex gap-2">
                        <TalentHoverCard className="shrink-0" talentId={props.talentId}>
                            <div className="w-8 h-8 rounded-full overflow-hidden" onClick={handleChannelClick}>
                                <img src={props.talentIcon} alt={props.talentName} />
                            </div>
                        </TalentHoverCard>
                        <div className="text-gray-700 dark:text-zinc-300 text-xs/4">
                            <div onClick={handleChannelClick}>{props.talentName}</div>
                            <div className=" text-xs/4">
                                {isLive
                                    ? props.viewers && props.viewers > 0
                                        ? t("video_info.watching_now", {
                                              value: formatNum(props.viewers),
                                          })
                                        : t("video_info.started_at", {
                                              value: getFormattedDate(props.actualStartTime!, "relative"),
                                          })
                                    : isScheduled
                                    ? t("video_info.scheduled_at", {
                                          full_date: getFormattedDate(props.scheduledStartTime, "short"),
                                      })
                                    : t("video_info.ended_stream", {
                                          value: getFormattedDate(
                                              props.actualEndTime ?? props.scheduledStartTime,
                                              "relative"
                                          ),
                                      })}
                            </div>
                        </div>
                    </div>
                    <VideoDropdown
                        programId={props.id}
                        isLive={isLive}
                        notifyShow={isScheduled}
                        url={props.url}
                        topicId={props.topicId}
                    />
                </div>
            </div>
        </div>
    );
};

export const TallVideoItemSkeleton = ({ className }: Pick<BaseVideoItemProps, "className">) => {
    return (
        <div className={clsx("flex flex-col gap-2 animate-pulse", className)}>
            <div className="aspect-video bg-gray-300 dark:bg-zinc-700 rounded-lg"></div>
            <div className="flex flex-col gap-2">
                <div>
                    <div className="w-full h-4 mt-0.5 bg-gray-300 dark:bg-zinc-700 rounded-md"></div>
                    <div className="w-3/4 h-4 mt-1 mb-0.5 bg-gray-300 dark:bg-zinc-700 rounded-md"></div>
                </div>
                <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-zinc-700"></div>
                    <div>
                        <div className=" w-16 h-3 mt-0.5 bg-gray-300 dark:bg-zinc-700 rounded-md"></div>
                        <div className=" w-24 h-3 mt-1 mb-0.5 bg-gray-300 dark:bg-zinc-700 rounded-md"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export const VideoItem = (props: VideoItemProps) => {
    const setPlaying = useSetAtom(holoTvPlayingAtom);

    const handleClick = () => {
        setPlaying(false);
    };
    return (
        <a
            href={props.url}
            target="_blank"
            rel="noreferrer"
            onClick={handleClick}
            className={clsx(
                "block rounded-lg",
                "focus:outline-hidden focus-visible:ring-2 focus-visible:ring-blue-300"
            )}
        >
            {props.size === "wide" ? <WideVideoItem {...props} /> : <TallVideoItem {...props} />}
        </a>
    );
};
