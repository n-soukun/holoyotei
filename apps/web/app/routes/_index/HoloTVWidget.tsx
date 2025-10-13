import { useAtom, useAtomValue, useSetAtom } from "jotai";
import { MouseEventHandler, useEffect, useRef, useState } from "react";
import clsx from "clsx";
import ReactPlayer from "react-player";
import { useFetcher, useRevalidator } from "react-router";

import { holoTvAtom, holoTvPlayingAtom, holoTvProgramAtom, ProgramWithTalent } from "../../atoms/holotv.atom";
import type { Program, Talent } from "@holoyotei/db";
import { IoAlertCircle, IoNotifications, IoNotificationsOutline } from "react-icons/io5";
import { DateText } from "../../components/DateText";
import { useWebPushSubscriber } from "../../hooks/useWebPushSubscriber";
import { useHover } from "../../hooks/useHover";
import { MiniSpinner } from "../../components/MiniSpinner";
import { TalentHoverCard } from "~/components/TalentHoverCard";
import { useTranslation } from "react-i18next";

import { LoaderData as RecomendProgramLoaderData } from "../api.programs.recomend";
import toast, { Toast } from "react-hot-toast";
import { Button } from "~/components/ui/button";
import { al } from "node_modules/react-router/dist/development/context-DSyS5mLj.mjs";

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

interface ChangeMyoshiProgramToastProps {
    t: Toast;
    onCancel: (e: React.MouseEvent) => void;
}

const ChangeMyoshiProgramToast: React.FC<ChangeMyoshiProgramToastProps> = ({ t, onCancel }) => {
    return (
        <span
            className={clsx(
                " flex items-center bg-card border border-border rounded-lg p-2 text-card-foreground shadow-lg transition-all",
                "pointer-events-auto",
                t.visible ? "animate-toast-enter" : "animate-toast-leave"
            )}
        >
            <div className="mx-2">My推しの配信に切り替えました</div>
            <Button size="sm" variant="link" onClick={onCancel}>
                もとに戻す
            </Button>
        </span>
    );
};

export const HoloTVWidget = ({ className, ...props }: HoloTVWidgetProps) => {
    const recomendProgramFetcher = useFetcher<RecomendProgramLoaderData>();
    const [omitProgramIds, setOmitProgramIds] = useState<number[]>([]); //除外する番組IDリスト
    const holoTvState = useAtomValue(holoTvAtom);
    const setHoloTvProgram = useSetAtom(holoTvProgramAtom);
    const [playling, setPlaying] = useAtom(holoTvPlayingAtom);

    // 初回レンダリング時に推薦番組を取得
    useEffect(() => {
        recomendProgramFetcher.load("/api/programs/recomend");
    }, []);

    useEffect(() => {
        if (!recomendProgramFetcher.data) return;
        const data = recomendProgramFetcher.data;
        if (data.program?.id === holoTvState.program?.id) return;
        if (omitProgramIds.includes(data.program?.id || 0)) return; //既に除外リストにある場合はスキップ
        if (holoTvState.program != null && !data.isFavorite) return; //現在の番組があり、推薦番組がMy推しでない場合はスキップ
        setHoloTvProgram(data.program);
        if (data.isFavorite && holoTvState.program != null) {
            toast.custom((t) => (
                <ChangeMyoshiProgramToast
                    t={t}
                    onCancel={(e) => {
                        e.stopPropagation();
                        setOmitProgramIds((prev) => [...prev, ...(data.program ? [data.program.id] : [])]); // 除外リストに追加
                        setHoloTvProgram(holoTvState.program); // 元に戻す
                        return toast.dismiss(t.id);
                    }}
                />
            ));
        }
    }, [recomendProgramFetcher.data]);

    const handleEnded = () => {
        setPlaying(false);
        recomendProgramFetcher.load(`/api/programs/recomend?omit=${holoTvState.program?.id}`); //現在の番組を除外して推薦を取得
    };

    if (recomendProgramFetcher.state !== "idle") {
        return <HoloTVWidgetSkeleton className={className} />;
    }

    return (
        <div className={clsx("aspect-video lg:rounded-2xl overflow-hidden", className)} {...props}>
            {holoTvState.program && holoTvState.program.status === 0 ? (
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
                    onEnded={handleEnded}
                    onPause={() => setPlaying(false)}
                    onPlay={() => setPlaying(true)}
                />
            ) : (
                <div className=" w-full h-full bg-gray-200 dark:bg-zinc-800"></div>
            )}
        </div>
    );
};

export const HoloTVWidgetSkeleton = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
    return (
        <div className={clsx("aspect-video lg:rounded-2xl overflow-hidden", className)} {...props}>
            <div className=" w-full h-full bg-gray-200 dark:bg-zinc-800 animate-pulse"></div>
        </div>
    );
};
