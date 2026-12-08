import { internalApi } from "~/lib/internalApi.server";
import type { SidebarTalent } from "~/types/internalApi";
import { getOneWeekRangeDates } from "~/utils/date";

/** サイドバーに並べるタレントの数（推し + おすすめ） */
const SIDEBAR_TALENTS_SIZE = 15;

async function getMyoshiTalents(userId: string): Promise<SidebarTalent[]> {
    const { end: oneWeekLater } = getOneWeekRangeDates();
    const res = await internalApi.users[":userId"]["favorite-talents"].activity.$get({
        param: { userId },
        query: { scheduledBefore: oneWeekLater.toISOString() },
    });
    if (!res.ok) throw new Error(`Failed to get favorite talents: ${res.status}`);
    return (await res.json()).talents;
}

async function getRecommendedTalents(size: number, omitTalentIds: number[]): Promise<SidebarTalent[]> {
    const res = await internalApi.talents.recommended.$get({
        query: {
            size: String(Math.max(size, 0)),
            ...(omitTalentIds.length > 0 ? { omitTalentIds: omitTalentIds.join(",") } : {}),
        },
    });
    if (!res.ok) throw new Error(`Failed to get recommended talents: ${res.status}`);
    return (await res.json()).talents;
}

async function getTotalLiveViewers(): Promise<number> {
    const res = await internalApi.programs.live.viewers.$get();
    if (!res.ok) throw new Error(`Failed to get total live viewers: ${res.status}`);
    return (await res.json()).total;
}

/**
 * サイドバー用のデータを取得する。ストリーミングで返せるよう Promise のまま返す。
 * おすすめタレントは推しタレントを除いた残りの枠を埋める。
 */
export function getSidebarData(userId: string | null) {
    const myoshiTalentsAsync = userId ? getMyoshiTalents(userId) : undefined;
    const recommendedTalentsAsync = (async () => {
        const myoshiTalents = (await myoshiTalentsAsync) ?? [];
        return getRecommendedTalents(
            SIDEBAR_TALENTS_SIZE - myoshiTalents.length,
            myoshiTalents.map((t) => t.id)
        );
    })();
    const totalLiveViewersAsync = getTotalLiveViewers();

    return { myoshiTalentsAsync, recommendedTalentsAsync, totalLiveViewersAsync };
}
