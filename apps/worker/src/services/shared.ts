import type { Prisma, Program, Talent, YouTubeChannel } from "@holoyotei/db";

/** Program.status の値 */
export const ProgramStatus = {
    Scheduled: 0,
    Live: 1,
    Ended: 2,
} as const;
export type ProgramStatus = (typeof ProgramStatus)[keyof typeof ProgramStatus];

/** タレントのメインの YouTube チャンネル（登録者数が最も多い1件）を取るための引数 */
export const mainYouTubeChannelArgs = {
    orderBy: { subscriberCount: "desc" },
    take: 1,
} satisfies Prisma.YouTubeChannelFindManyArgs;

/** サイドバーに表示するタレント1件分 */
export type SidebarTalent = Pick<Talent, "id" | "nameJp" | "nameEn" | "icon"> & {
    /** 直近（または配信中）の担当番組のタイトル */
    programTitle: string | null;
    scheduledAt: Date | null;
    url: string;
    /** 担当番組が配信中か */
    isLive: boolean;
    /** 直近のコラボ出演番組。お気に入りのアクティビティでのみ返す */
    colabo?: {
        title: string;
        isLive: boolean;
        scheduledAt: Date;
    } | null;
};

/**
 * タレントと直近の番組からサイドバー用のデータを作る。
 * `colaboProgram` を省略するとコラボ情報（`colabo`）を含めない。
 */
export function toSidebarTalent(
    talent: Talent & { ytChannels: Pick<YouTubeChannel, "url">[] },
    program: Program | null,
    colaboProgram?: Program | null
): SidebarTalent {
    const result: SidebarTalent = {
        id: talent.id,
        nameJp: talent.nameJp,
        nameEn: talent.nameEn,
        icon: talent.icon,
        programTitle: program?.title ?? null,
        scheduledAt: program?.scheduledStartTime ?? null,
        url: program?.url || colaboProgram?.url || talent.ytChannels[0]?.url || "",
        isLive: program?.status === ProgramStatus.Live,
    };

    if (colaboProgram !== undefined) {
        result.colabo = colaboProgram
            ? {
                  title: colaboProgram.title,
                  isLive: colaboProgram.actualStartTime !== null && colaboProgram.actualEndTime === null,
                  scheduledAt: colaboProgram.scheduledStartTime,
              }
            : null;
    }

    return result;
}
