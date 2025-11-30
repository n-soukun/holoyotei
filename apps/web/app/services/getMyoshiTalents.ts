import { getOneWeekRangeDates } from "~/utils/date";
import { TalentData } from "../components/HomeSideBar/TalentItem";
import { prisma } from "../lib/prisma";

export async function getMyoshiTalents(userId: string): Promise<TalentData[]> {
    // 今日を含む1週間後の日付を取得
    const { end: oneWeekLater } = getOneWeekRangeDates();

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
                                    scheduledStartTime: {
                                        lt: oneWeekLater, // 1週間以内の配信予定
                                    },
                                },
                                take: 1,
                                orderBy: {
                                    scheduledStartTime: "asc",
                                },
                            },
                            colaboPrograms: {
                                where: {
                                    actualEndTime: { equals: null },
                                    scheduledStartTime: {
                                        lt: oneWeekLater, // 1週間以内の配信予定
                                    },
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
