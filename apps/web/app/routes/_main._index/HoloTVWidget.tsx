import { forwardRef, MouseEventHandler, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import ReactPlayer from "react-player";
import { useFetcher, useRevalidator } from "react-router";

import { IoAlertCircle, IoNotifications, IoNotificationsOutline } from "react-icons/io5";
import { DateText } from "../../components/DateText";
import { useWebPushSubscriber } from "../../hooks/useWebPushSubscriber";
import { useHover } from "../../hooks/useHover";
import { MiniSpinner } from "../../components/MiniSpinner";
import { TalentHoverCard } from "~/components/TalentHoverCard";
import { Trans, useTranslation } from "react-i18next";

import { LoaderData as RecomendProgramLoaderData } from "../api.programs.recommended";
import { useHoloTV, type ProgramWithTalent } from "~/hooks/useHoloTV";
import { useFormattedDate } from "~/hooks/useFormattedDate";

export interface HoloTVWidgetProps extends React.HTMLAttributes<HTMLDivElement> {}

const isClient = typeof document !== "undefined";

export interface NoticeButtonProps {
    className?: string;
    topicId: string;
}

const NoticeButton = (props: NoticeButtonProps) => {
    const { t } = useTranslation();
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
                {reqStatus === "error"
                    ? t("error.word")
                    : subStatus === "subscribed"
                    ? t("video_info.notification_subscribed")
                    : t("video_info.subscribe_notification")}
            </div>
        </button>
    );
};

export interface ScheduledProgramWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
    program: ProgramWithTalent;
}

export const ScheduledProgramWidget = ({ className, program, ...props }: ScheduledProgramWidgetProps) => {
    const [now, setNow] = useState(new Date());
    const formatDate = useFormattedDate();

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
            <a className="w-full h-full" href={program.url} target="_blank" rel="noopener noreferrer">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
                    <img
                        src={`http://img.youtube.com/vi/${program.url.split("=")[1] ?? ""}/maxresdefault.jpg`}
                        alt="thumbnail"
                        className="w-full h-full object-cover blur-md z-0 scale-105"
                    />
                    <div className=" absolute top-0 left-0 w-full h-full bg-white/25 dark:bg-black/25 z-10"></div>
                </div>
                <img
                    src={`http://img.youtube.com/vi/${program.url.split("=")[1] ?? ""}/maxresdefault.jpg`}
                    alt="thumbnail"
                    className=" relative h-full aspect-video mx-auto z-10"
                />
            </a>
            <div className=" z-20 absolute bottom-0 left-0 w-full p-4 pt-8 bg-linear-to-t from-black/70 via-black/40 via-70% to-transparent">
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
                            {new Date(program.scheduledStartTime).getTime() - now.getTime() < 60_000 ? (
                                <span className=" text-sm">
                                    <Trans i18nKey="holotv.starting_soon" />
                                </span>
                            ) : (
                                <>
                                    <Trans
                                        i18nKey="holotv.scheduled_at"
                                        components={{
                                            bold: <span className=" font-semibold" />,
                                            small: <span className=" text-sm" />,
                                        }}
                                        values={{ date: formatDate(new Date(program.scheduledStartTime), "relative") }}
                                    />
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

export const HoloTVWidget = forwardRef<HTMLDivElement, HoloTVWidgetProps>(({ className, ...props }, ref) => {
    const recomendProgramFetcher = useFetcher<RecomendProgramLoaderData>();

    const { program, isPlaying, setPlaying } = useHoloTV();

    if (recomendProgramFetcher.state !== "idle") {
        return <HoloTVWidgetSkeleton className={className} />;
    }

    return (
        <div ref={ref} className={clsx("w-full aspect-video lg:rounded-b-2xl overflow-hidden", className)} {...props}>
            {program && program.status === 0 ? (
                <ScheduledProgramWidget program={program} />
            ) : isClient ? (
                <ReactPlayer
                    url={program?.url}
                    controls
                    width="100%"
                    height="100%"
                    muted
                    playing={isPlaying}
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
                    onPause={() => setPlaying(false)}
                    onPlay={() => setPlaying(true)}
                />
            ) : (
                <div className=" w-full h-full bg-gray-200 dark:bg-zinc-800"></div>
            )}
        </div>
    );
});

export const HoloTVWidgetSkeleton = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
    return (
        <div className={clsx("aspect-video lg:rounded-b-2xl overflow-hidden", className)} {...props}>
            <div className=" w-full h-full bg-gray-200 dark:bg-zinc-800 animate-pulse"></div>
        </div>
    );
};
