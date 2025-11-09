import { prisma } from "~/lib/prisma";
import { sessionStorage } from "~/modules/sessions.server";
import type { Route } from "./+types/api.programs.recommended";
import type { ProgramWithTalent } from "../hooks/useHoloTV";

export async function loader({ request }: Route.LoaderArgs) {
    // 現在放送中の番組を取得
    const omitProgramIds =
        new URL(request.url).searchParams
            .get("omit")
            ?.split(",")
            .map((id) => parseInt(id.trim(), 10))
            .filter((id): id is number => !Number.isNaN(id) && id > 0) || [];

    // セッション情報を取得
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));
    const userId = session.has("user") ? session.get("user")?.id : null;

    const programSelect = {
        id: true,
        videoId: true,
        title: true,
        status: true,
        url: true,
        scheduledStartTime: true,
        topicId: true,
        talent: {
            select: {
                id: true,
                nameJp: true,
                nameEn: true,
                icon: true,
                youtubeChannelUrl: true,
            },
        },
        platform: true,
        isEmbeddable: true,
    };

    let recomendProgram: ProgramWithTalent | null = null;
    let isFavorite = false;
    if (userId) {
        const preferenceTalents = await prisma.favoriteTalentsOnUsers.findMany({
            where: {
                userId,
            },
            select: {
                talent: {
                    select: {
                        id: true,
                        programs: {
                            where: {
                                status: 1,
                                NOT: {
                                    id: omitProgramIds ? { in: omitProgramIds } : undefined,
                                },
                                isEmbeddable: true,
                            },
                            select: programSelect,
                            orderBy: {
                                scheduledStartTime: "asc",
                            },
                            take: 1,
                        },
                        colaboPrograms: {
                            where: {
                                status: 1,
                                NOT: {
                                    id: omitProgramIds ? { in: omitProgramIds } : undefined,
                                },
                                isEmbeddable: true,
                            },
                            select: programSelect,
                            orderBy: {
                                scheduledStartTime: "asc",
                            },
                            take: 1,
                        },
                    },
                },
            },
            orderBy: {
                order: "asc",
            },
        });

        // 配信の状態はprograms.statusで判断する
        // programsまたはcolaboProgramsにはライブ中もしくは配信予定の1件が入っている
        // 優先順位
        // 1. 一番好きなタレントのライブ中の番組
        // 2. 一番好きなタレントの出演しているライブ中の番組
        // 3. 二番目に好きなタレントのライブ中の番組
        // .....

        for (const pref of preferenceTalents) {
            // ライブ中の番組を優先
            if (pref.talent.programs.length > 0 && pref.talent.programs[0].status === 1) {
                recomendProgram = pref.talent.programs[0];
                break;
            }

            // 出演中の番組を次に優先
            if (pref.talent.colaboPrograms.length > 0 && pref.talent.colaboPrograms[0].status === 1) {
                recomendProgram = pref.talent.colaboPrograms[0];
                break;
            }
        }

        if (recomendProgram) {
            isFavorite = true;
        }
    }

    // 一番同接数の多い番組を推薦
    if (!recomendProgram) {
        recomendProgram = await prisma.program.findFirst({
            where: {
                status: { in: [1] },
                NOT: {
                    id: omitProgramIds ? { in: omitProgramIds } : undefined,
                },
                concurrentViewers: {
                    not: null,
                },
                isEmbeddable: true,
            },
            select: programSelect,
            orderBy: [{ concurrentViewers: "desc" }],
        });
    }

    if (recomendProgram === null) {
        // 一番早く配信が始まる番組を推薦
        recomendProgram = await prisma.program.findFirst({
            where: {
                status: { in: [0, 1] },
                NOT: {
                    id: omitProgramIds ? { in: omitProgramIds } : undefined,
                },
                isEmbeddable: true,
            },
            select: programSelect,
            orderBy: [{ scheduledStartTime: "asc" }],
        });
    }

    return {
        program: recomendProgram,
        isFavorite,
    };
}

export type LoaderData = Awaited<ReturnType<typeof loader>>;
