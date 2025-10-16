import { TalentData } from "../components/HomeSideBar/TalentItem";
import { prisma } from "../lib/prisma";
import { Program } from "@holoyotei/db";

export async function getRecommendedTalents(size: number = 15, omitTalentIds: number[] = []): Promise<TalentData[]> {
    const livePrograms = await prisma.program.findMany({
        where: {
            status: 1,
        },
        orderBy: {
            concurrentViewers: "desc",
        },
        include: {
            talent: {
                include: {
                    ytChannels: true,
                },
            },
        },
        take: size + omitTalentIds.length,
    });

    let recommendedTalents: TalentData[] = livePrograms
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
        .filter((talent) => !omitTalentIds.includes(talent.id))
        .slice(0, size)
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

    // dbソートだとconcurrentViewersがnullの配信が上に来てしまうため、ここで再ソート
    recommendedTalents = recommendedTalents.sort((a, b) => {
        const aViewers = livePrograms.find((p) => p.talentId === a.id)?.concurrentViewers ?? -1;
        const bViewers = livePrograms.find((p) => p.talentId === b.id)?.concurrentViewers ?? -1;
        return bViewers - aViewers;
    });

    if (recommendedTalents.length < size) {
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
                .slice(0, size - recommendedTalents.length)
        );
    }
    return recommendedTalents;
}
