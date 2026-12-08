import { internalApi, internalApiAs } from "~/lib/internalApi.server";
import type { SidebarTalent } from "~/types/internalApi";
import { getOneWeekRangeDates } from "~/utils/date";

/** サイドバーに並べるタレントの数（推し + おすすめ） */
const SIDEBAR_TALENTS_SIZE = 15;

async function getMyoshiTalents(accessToken: string): Promise<SidebarTalent[]> {
    const { end: oneWeekLater } = getOneWeekRangeDates();
    const res = await internalApiAs(accessToken).me["favorite-talents"].activity.$get({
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
 * accessToken はログイン中ならそのユーザーのアクセストークン。
 */
export function getSidebarData(accessToken: string | null) {
    const myoshiTalentsAsync = accessToken ? getMyoshiTalents(accessToken) : undefined;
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
