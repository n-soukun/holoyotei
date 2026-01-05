import { Suspense, useEffect, useRef, useState } from "react";
import { useAtom, useSetAtom } from "jotai";
import { Await, useRevalidator } from "react-router";
import type { MetaFunction } from "react-router";
import { Program } from "@holoyotei/db";

import { prisma } from "../../lib/prisma";

import { sessionStorage } from "../../modules/sessions.server";

import { topicAtom } from "../../atoms/topic.atom";
import { useFocusReturns } from "../../hooks/useFocusReturns";

import { LiveProgramsWidget, LiveProgramsWidgetSkeleton } from "./LiveProgramsWidget";
import { ScheduledProgramsWidget, ScheduledProgramsWidgetSkeleton } from "./ScheduledProgramsWidget";
import { EndedProgramsWidget, EndedProgramsWidgetSkeleton } from "./EndedProgramsWidget";
import { Footer } from "./Footer";
import { HoloTVWidget } from "./HoloTVWidget";
import { HotProgramsWidget, HotProgramsWidgetSkeleton } from "./HotProgramsWidget";

import { getInstance } from "~/middlewares/i18next";

import { Route } from "./+types/route";

import { MarqueeAreaWidget } from "./MarqueeAreaWidget";
import { getOneWeekRangeDates } from "~/utils/date";
import clsx from "clsx";
import { theaterModeAtom } from "~/atoms/layout.atom";
import { useSmartRevalidation } from "~/hooks/useAggressiveRevalidation";

export const meta: MetaFunction = ({ data: _data }) => {
    const data = _data as Awaited<ReturnType<typeof loader>>;
    return [
        { title: data.title },
        {
            name: "description",
            content: data.description,
        },
        {
            name: "google-adsense-account",
            content: "ca-pub-9997152992819358",
        },
    ];
};

export const header = () => {
    return {
        "Cache-Control": "public, max-age=0, s-maxage=60, stale-while-revalidate=30",
    };
};

async function getLivePrograms() {
    return prisma.program.findMany({
        where: {
            status: 1,
        },
        orderBy: [
            {
                scheduledStartTime: "asc",
            },
            {
                id: "asc",
            },
        ],
        include: {
            talent: {
                include: {
                    ytChannels: {
                        orderBy: {
                            subscriberCount: "desc",
                        },
                        take: 1,
                    },
                },
            },
        },
    });
}

async function getScheduledPrograms() {
    const { end: oneWeekLater } = getOneWeekRangeDates();

    return prisma.program.findMany({
        where: {
            status: 0,
            scheduledStartTime: {
                lt: oneWeekLater, // 1週間以内の配信予定
            },
        },
        orderBy: [
            {
                scheduledStartTime: "asc",
            },
            {
                id: "asc",
            },
        ],
        include: {
            talent: {
                include: {
                    ytChannels: {
                        orderBy: {
                            subscriberCount: "desc",
                        },
                        take: 1,
                    },
                },
            },
        },
    });
}

async function getEndedPrograms() {
    return prisma.program.findMany({
        where: {
            status: 2,
        },
        orderBy: [
            {
                actualEndTime: "desc",
            },
            {
                id: "asc",
            },
        ],
        include: {
            talent: {
                include: {
                    ytChannels: {
                        orderBy: {
                            subscriberCount: "desc",
                        },
                        take: 1,
                    },
                },
            },
        },
        take: 5,
    });
}

async function getUserSubscribedTopics(userId: string, scheduledPrograms: Promise<Program[]>) {
    const awaitedPrograms = await scheduledPrograms;
    const topicIds = awaitedPrograms.map((p) => p.topicId).filter((id) => id !== null);
    return prisma.webPushTopic.findMany({
        where: {
            id: { in: topicIds },
            users: {
                some: {
                    id: userId,
                },
            },
        },
        select: {
            id: true,
        },
    });
}

async function orderProgramsByViews(programs: ReturnType<typeof getLivePrograms>) {
    return [...(await programs)].sort((a, b) => (b.concurrentViewers ?? 0) - (a.concurrentViewers ?? 0));
}

async function createHotProgramsFeed(
    hotPrograms: ReturnType<typeof orderProgramsByViews>,
    scheduledPrograms: ReturnType<typeof getScheduledPrograms>
) {
    const hotProgramsData = await hotPrograms;
    const scheduledProgramsData = await scheduledPrograms;

    const hotProgramsIds = hotProgramsData.map((p) => p.id);
    const scheduledProgramsToFill = scheduledProgramsData.filter((p) => !hotProgramsIds.includes(p.id));

    return hotProgramsData.concat(scheduledProgramsToFill.slice(0, 3));
}

export const loader = async ({ request, context }: Route.LoaderArgs) => {
    const nonce = context.nonce;
    const { t } = getInstance(context);
    const title = t("title");
    const description = t("description");

    // セッション情報を取得
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));
    const userId = session.has("user") ? session.get("user")?.id : null;

    const liveProgramsAsync = getLivePrograms();
    const endedProgramsAsync = getEndedPrograms();
    const scheduledProgramsAsync = getScheduledPrograms();

    const topics = userId ? getUserSubscribedTopics(userId, scheduledProgramsAsync) : undefined;

    const hotProgramsAsync = orderProgramsByViews(liveProgramsAsync);

    // ライブ配信の視聴者数上位3つを抜き出す
    const hotProgramsFeedAsync = createHotProgramsFeed(hotProgramsAsync, scheduledProgramsAsync);
    return {
        nonce,
        title,
        description,
        livePrograms: liveProgramsAsync,
        scheduledPrograms: scheduledProgramsAsync,
        hotPrograms: hotProgramsFeedAsync,
        endedPrograms: endedProgramsAsync,
        topics,
        timestamp: Date.now(),
        userId: userId ?? null,
    };
};

export type LoaderData = Awaited<ReturnType<typeof loader>>;

export default function Index({ loaderData }: Route.ComponentProps) {
    const setTopic = useSetAtom(topicAtom);
    const { nonce, topics, hotPrograms, livePrograms, scheduledPrograms, endedPrograms, userId } = loaderData;
    const revalidator = useRevalidator();

    // フォーカス復帰時に再検証
    // useFocusReturns(() => {
    //     const timer = setTimeout(() => {
    //         if (navigator.onLine) {
    //             revalidator.revalidate();
    //         }
    //     }, 1000);
    //     return () => clearTimeout(timer);
    // });
    useSmartRevalidation();

    useEffect(() => {
        topics?.then((topics) => {
            setTopic(topics.map((topic) => topic.id));
        });
    }, [topics, setTopic]);

    const [isTheaterMode, setIsTheaterMode] = useAtom(theaterModeAtom);
    const handleTheaterModeChange = (mode: boolean) => {
        setIsTheaterMode(mode);
    };

    const [holoTvHeight, setHoloTvHeight] = useState<number | null>(null);
    const holoTvRef = useRef<HTMLDivElement>(null);
    // HoloTVウィジェットの高さを監視
    useEffect(() => {
        const observer = new ResizeObserver((entries) => {
            for (let entry of entries) {
                setHoloTvHeight(entry.contentRect.height);
            }
        });
        if (holoTvRef.current) {
            observer.observe(holoTvRef.current);
        }
        return () => {
            observer.disconnect();
        };
    }, []);

    return (
        <div className=" w-full xl:flex-row flex-col flex xl:gap-4 gap-10 pb-4">
            <div className=" w-full">
                <div className="mb-4 w-full max-w-full">
                    <MarqueeAreaWidget isTheaterMode={isTheaterMode} onTheaterModeChange={handleTheaterModeChange} />
                    <HoloTVWidget
                        ref={holoTvRef}
                        className={clsx("w-full aspect-video", isTheaterMode ? " max-h-screen" : "max-h-[360px]")}
                    />
                </div>
                <div className=" lg:p-0 px-4">
                    <Suspense fallback={<LiveProgramsWidgetSkeleton />}>
                        <Await resolve={livePrograms}>
                            {(value) => <LiveProgramsWidget programs={value} userId={userId} />}
                        </Await>
                    </Suspense>
                    <Suspense fallback={<ScheduledProgramsWidgetSkeleton className=" mt-10" />}>
                        <Await resolve={scheduledPrograms}>
                            {(value) => <ScheduledProgramsWidget programs={value} userId={userId} className=" mt-10" />}
                        </Await>
                    </Suspense>
                </div>
            </div>
            <div className=" xl:w-[480px] shrink-0 lg:p-0 px-4">
                <Suspense
                    fallback={
                        <div className="mb-4 xl:block hidden w-full">
                            <HotProgramsWidgetSkeleton />
                        </div>
                    }
                >
                    <Await resolve={hotPrograms}>
                        {(value) => (
                            <div className="mb-4 xl:block hidden w-full">
                                <HotProgramsWidget
                                    programs={value}
                                    userId={userId}
                                    maxHeight={(holoTvHeight ?? 360) + "px"}
                                />
                            </div>
                        )}
                    </Await>
                </Suspense>
                <Suspense fallback={<EndedProgramsWidgetSkeleton />}>
                    <Await resolve={endedPrograms}>
                        {(value) => <EndedProgramsWidget programs={value} userId={userId} />}
                    </Await>
                </Suspense>
                <Footer nonce={nonce} className="mt-4 sticky top-4" />
            </div>
        </div>
    );
}
