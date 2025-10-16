import { Suspense, useEffect } from "react";
import { useSetAtom } from "jotai";
import { Await, useRevalidator } from "react-router";
import type { MetaFunction } from "react-router";
import { Program } from "@holoyotei/db";
import isMobile from "is-mobile";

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
import { AdmaxAD } from "~/components/AdmaxAD";
import { SPOnly } from "~/components/SPOnly";
import { getInstance } from "~/middlewares/i18next";

import { Route } from "./+types/route";

import { MarqueeAreaWidget } from "./MarqueeAreaWidget";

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
        orderBy: {
            scheduledStartTime: "asc",
        },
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
    return prisma.program.findMany({
        where: {
            status: 0,
        },
        orderBy: {
            scheduledStartTime: "asc",
        },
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
        orderBy: {
            actualEndTime: "desc",
        },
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
    };
};

export type LoaderData = Awaited<ReturnType<typeof loader>>;

export default function Index({ loaderData }: Route.ComponentProps) {
    // const holoTvProgram = useAtomValue(holoTvProgramAtom);
    const holoTvProgram = null;
    const setTopic = useSetAtom(topicAtom);
    const { nonce, topics, hotPrograms, livePrograms, scheduledPrograms, endedPrograms } = loaderData;
    const revalidator = useRevalidator();
    useFocusReturns(() => {
        revalidator.revalidate();
    });

    useEffect(() => {
        topics?.then((topics) => {
            setTopic(topics.map((topic) => topic.id));
        });
    }, [topics, setTopic]);

    return (
        <div className=" w-full xl:flex-row flex-col flex gap-4 pb-4">
            <div className=" w-full">
                <div className="mb-4 w-full max-w-full">
                    <MarqueeAreaWidget />
                    <HoloTVWidget className="w-full xl:max-h-full max-h-[360px] aspect-video" />
                </div>
                <div className=" lg:p-0 px-4">
                    {isMobile({ tablet: true }) ? (
                        <SPOnly>
                            <div className=" mb-4 flex justify-center">
                                <div className=" w-[320px] h-[50px] bg-slate-100 dark:bg-zinc-900">
                                    <AdmaxAD
                                        nonce={nonce}
                                        admaxId="48c7fbe16c0204b4d99af49ab405093f"
                                        width={320}
                                        height={50}
                                        type="banner"
                                    />
                                </div>
                            </div>
                        </SPOnly>
                    ) : (
                        <SPOnly pc={true}>
                            <div className=" mb-4 flex justify-center">
                                <div className=" w-[468px] h-[60px] bg-slate-100 dark:bg-zinc-900">
                                    <AdmaxAD
                                        nonce={nonce}
                                        admaxId="4b59eaa6baf81b1599f1ab17fcce4b3b"
                                        width={468}
                                        height={60}
                                        type="banner"
                                    />
                                </div>
                            </div>
                        </SPOnly>
                    )}
                    <Suspense fallback={<LiveProgramsWidgetSkeleton />}>
                        <Await resolve={livePrograms}>{(value) => <LiveProgramsWidget programs={value} />}</Await>
                    </Suspense>
                    <Suspense fallback={<ScheduledProgramsWidgetSkeleton />}>
                        <Await resolve={scheduledPrograms}>
                            {(value) => <ScheduledProgramsWidget programs={value} className=" mt-6" />}
                        </Await>
                    </Suspense>
                </div>
            </div>
            <div className=" xl:max-w-[480px] shrink-0 lg:p-0 px-4">
                <Suspense fallback={<HotProgramsWidgetSkeleton className="mb-4 xl:block hidden" />}>
                    <Await resolve={hotPrograms}>
                        {(value) => (
                            <div className="mb-4 xl:block hidden w-full">
                                <HotProgramsWidget programs={value} />
                            </div>
                        )}
                    </Await>
                </Suspense>
                <Suspense fallback={<EndedProgramsWidgetSkeleton />}>
                    <Await resolve={endedPrograms}>{(value) => <EndedProgramsWidget programs={value} />}</Await>
                </Suspense>
                <Footer nonce={nonce} className="mt-4 sticky top-4" />
            </div>
        </div>
    );
}
