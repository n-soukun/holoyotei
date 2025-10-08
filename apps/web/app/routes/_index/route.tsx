import { Suspense, useEffect } from "react";
import { useSetAtom } from "jotai";
import { Await, useLoaderData, useRevalidator } from "@remix-run/react";
import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { defer } from "@remix-run/node";
import { Program } from "@holoyotei/db";
import { prisma } from "../../lib/prisma";

import { sessionStorage } from "~/modules/sessions.server";
import i18n from "~/modules/i18n.server";

import { topicAtom } from "~/atoms/topic.atom";
import { useFocusReturns } from "~/hooks/useFocusReturns";

import type { TalentData } from "./TalentItem";
import { LiveProgramsWidget, LiveProgramsWidgetSkeleton } from "./LiveProgramsWidget";
import { ScheduledProgramsWidget, ScheduledProgramsWidgetSkeleton } from "./ScheduledProgramsWidget";
import { EndedProgramsWidget, EndedProgramsWidgetSkeleton } from "./EndedProgramsWidget";
import { Footer } from "./Footer";
import { HoloTVWidget, HoloTVWidgetSkeleton } from "./HoloTVWidget";
import { HotProgramsWidget, HotProgramsWidgetSkeleton } from "./HotProgramsWidget";
import { DummyMyoshiList, MyoshiList, MyoshiListSkeleton } from "./MyoshiList";
import { TalentList, TalentListSkeleton } from "./TalentList";
import { TotalLiveViewrsWidget } from "./TotalLiveViewrsWidget";
import { fa } from "zod/v4/locales";

export const meta: MetaFunction = ({ data: _data }) => {
    const data = _data as Awaited<ReturnType<typeof loader>>["data"];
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

async function getMyoshiTalents(userId: string) {
    const user = await prisma.user.findUnique({
        where: {
            id: userId,
        },
        include: {
            favoriteTalents: {
                select: {
                    talent: {
                        include: {
                            programs: {
                                where: {
                                    actualEndTime: { equals: null },
                                },
                                take: 1,
                                orderBy: {
                                    scheduledStartTime: "asc",
                                },
                            },
                            colaboPrograms: {
                                where: {
                                    actualEndTime: { equals: null },
                                },
                                take: 1,
                                orderBy: {
                                    scheduledStartTime: "asc",
                                },
                            },
                            ytChannels: {
                                orderBy: {
                                    subscriberCount: "desc",
                                },
                                take: 1,
                            },
                        },
                    },
                },
                orderBy: {
                    order: "asc",
                },
            },
        },
    });

    if (!user) {
        return [];
    }

    return user.favoriteTalents.map((item) => {
        const talent = item.talent;
        const program = talent.programs[0];
        const colaboProgram = talent.colaboPrograms[0];

        const isLive = program ? program.status === 1 : false;

        return {
            id: talent.id,
            nameJp: talent.nameJp,
            nameEn: talent.nameEn,
            icon: talent.icon,
            programTitle: program?.title ?? null,
            scheduledAt: program?.scheduledStartTime.toISOString() ?? null,
            colabo: colaboProgram
                ? {
                      title: colaboProgram.title,
                      isLive: colaboProgram.actualStartTime !== null && colaboProgram.actualEndTime === null,
                      scheduledAt: colaboProgram.scheduledStartTime.toISOString(),
                  }
                : null,
            url: program?.url || colaboProgram?.url || talent.ytChannels[0].url,
            isLive: isLive,
        };
    });
}

async function orderProgramsByViews(programs: ReturnType<typeof getLivePrograms>) {
    return [...(await programs)].sort((a, b) => (b.concurrentViewers ?? 0) - (a.concurrentViewers ?? 0));
}

async function getRecommendedTalents(
    programs: ReturnType<typeof orderProgramsByViews>,
    myoshiTalents?: ReturnType<typeof getMyoshiTalents>
) {
    const myoshiTalentsData = await myoshiTalents;
    const hotPrograms = await orderProgramsByViews(programs);
    const recommendedTalentsSize = 15 - (myoshiTalentsData?.length ?? 0);

    let recommendedTalents: TalentData[] = hotPrograms
        .map((program) => {
            if (!program.talent) throw new Error("Talent not found");
            return {
                ...program.talent,
                programs: [
                    {
                        ...program,
                        talentId: program.talent.id,
                        talent: undefined,
                    },
                ] as unknown as Program[],
            };
        })
        .filter((talent) => !myoshiTalentsData?.some((t) => t.id === talent.id))
        .slice(0, recommendedTalentsSize)
        .map((talent) => {
            const program = talent.programs[0];
            const isLive = program.status === 1;
            const url = program?.url || talent.ytChannels[0]?.url;
            return {
                id: talent.id,
                nameJp: talent.nameJp,
                nameEn: talent.nameEn,
                icon: talent.icon,
                programTitle: isLive ? program?.title : null,
                scheduledAt: isLive ? program.scheduledStartTime.toISOString() : null,
                url,
                isLive,
            };
        });

    if (recommendedTalents.length < recommendedTalentsSize) {
        const recomendTalents = await prisma.talent.findMany({
            where: {
                isGraduated: false,
                isGroup: false,
            },
            orderBy: {
                youtubeSubscribers: "desc",
            },
            take: 15,
            include: {
                ytChannels: {
                    orderBy: {
                        subscriberCount: "desc",
                    },
                    take: 1,
                },
            },
        });
        const recomendTalentsData = recomendTalents.map((talent) => ({
            id: talent.id,
            nameJp: talent.nameJp,
            nameEn: talent.nameEn,
            icon: talent.icon,
            programTitle: null,
            scheduledAt: null,
            url: talent.ytChannels[0]?.url || "",
            isLive: false,
        }));
        recommendedTalents = recommendedTalents.concat(
            recomendTalentsData
                .filter((rt) => !recommendedTalents.some((t) => t.id === rt.id))
                .slice(0, recommendedTalentsSize - recommendedTalents.length)
        );
    }
    return recommendedTalents;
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

async function calcTotalLiveViewers(livePrograms: ReturnType<typeof getLivePrograms>) {
    return (await livePrograms).reduce((acc, cur) => acc + (cur.concurrentViewers ?? 0), 0);
}

export const loader = async ({ request, context }: LoaderFunctionArgs) => {
    const t = await i18n.getFixedT(request);
    const title = t("title");
    const description = t("description");

    // セッション情報を取得
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));
    const userId = session.has("user") ? session.get("user")?.id : null;

    const liveProgramsAsync = getLivePrograms();
    const endedProgramsAsync = getEndedPrograms();
    const scheduledProgramsAsync = getScheduledPrograms();

    const topics = userId ? getUserSubscribedTopics(userId, scheduledProgramsAsync) : undefined;

    const myoshiTalentsAsync = userId ? getMyoshiTalents(userId) : undefined;

    const hotProgramsAsync = orderProgramsByViews(liveProgramsAsync);

    const recommendedTalentsAsync = getRecommendedTalents(hotProgramsAsync, myoshiTalentsAsync);

    // ライブ配信の視聴者数上位3つを抜き出す
    const hotProgramsFeedAsync = createHotProgramsFeed(hotProgramsAsync, scheduledProgramsAsync);

    const totalLiveViewersAsync = calcTotalLiveViewers(liveProgramsAsync);
    return defer({
        title,
        description,
        totalLiveViewers: totalLiveViewersAsync,
        myoshiTalents: myoshiTalentsAsync,
        recommendedTalents: recommendedTalentsAsync,
        livePrograms: liveProgramsAsync,
        scheduledPrograms: scheduledProgramsAsync,
        hotPrograms: hotProgramsFeedAsync,
        endedPrograms: endedProgramsAsync,
        topics,
        timestamp: Date.now(),
    });
};

export type LoaderData = Awaited<ReturnType<typeof loader>>;

export default function Index() {
    const setTopic = useSetAtom(topicAtom);
    const {
        topics,
        myoshiTalents,
        recommendedTalents,
        totalLiveViewers,
        hotPrograms,
        livePrograms,
        scheduledPrograms,
        endedPrograms,
    } = useLoaderData<typeof loader>();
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
        <div className="grid grid-rows-[360px_1fr] grid-cols-[256px_640px_1fr] gap-4">
            <div className="row-span-2">
                {myoshiTalents ? (
                    <Suspense fallback={<MyoshiListSkeleton className="mb-4" />}>
                        <Await resolve={myoshiTalents}>
                            {(value) => (
                                <MyoshiList
                                    className=" mb-4"
                                    talents={value}
                                    onChange={() => revalidator.revalidate()}
                                />
                            )}
                        </Await>
                    </Suspense>
                ) : (
                    <DummyMyoshiList className="mb-4" />
                )}
                <Suspense fallback={<TalentListSkeleton />}>
                    <Await resolve={recommendedTalents}>{(value) => <TalentList talents={value} />}</Await>
                </Suspense>
                <Suspense fallback={<div className=" h-12 bg-gray-100 rounded-lg animate-pulse"></div>}>
                    <Await resolve={totalLiveViewers}>
                        {(value) => <TotalLiveViewrsWidget viewers={value} className="mt-4" />}
                    </Await>
                </Suspense>
            </div>
            <Suspense
                fallback={
                    <>
                        <HoloTVWidgetSkeleton />
                        <HotProgramsWidgetSkeleton />
                    </>
                }
            >
                <Await resolve={hotPrograms}>
                    {(value) => (
                        <>
                            <HoloTVWidget defaultProgram={value[0]} />
                            <HotProgramsWidget programs={value} />
                        </>
                    )}
                </Await>
            </Suspense>
            <div>
                <Suspense fallback={<LiveProgramsWidgetSkeleton />}>
                    <Await resolve={livePrograms}>{(value) => <LiveProgramsWidget programs={value} />}</Await>
                </Suspense>
                <Suspense fallback={<ScheduledProgramsWidgetSkeleton />}>
                    <Await resolve={scheduledPrograms}>
                        {(value) => <ScheduledProgramsWidget programs={value} className=" mt-6" />}
                    </Await>
                </Suspense>
            </div>
            <div>
                <Suspense fallback={<EndedProgramsWidgetSkeleton />}>
                    <Await resolve={endedPrograms}>{(value) => <EndedProgramsWidget programs={value} />}</Await>
                </Suspense>
                <Footer className="mt-4 sticky top-4" />
            </div>
        </div>
    );
}
