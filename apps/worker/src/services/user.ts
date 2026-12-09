import type { Prisma, User } from "@holoyotei/db";
import { isKnownError, isNotFound } from "@holoyotei/db";
import { prisma } from "../lib/prisma.js";
import { deleteAuth0UsersByEmail } from "../lib/auth0.js";
import {
    mainYouTubeChannelArgs,
    type SidebarTalent,
    TALENT_TOPIC_PREFIX,
    talentTopicName,
    toSidebarTalent,
} from "./shared.js";
import { talentSummarySelect, type TalentSummary } from "./talent.js";

/** ログイン時に Auth0 のプロフィールでユーザーを作成または更新する */
export async function syncUser(profile: Pick<User, "email" | "name" | "icon">): Promise<User> {
    return prisma.user.upsert({
        where: { email: profile.email },
        update: { name: profile.name, icon: profile.icon },
        create: profile,
    });
}

export async function findUserByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { email } });
}

/** 言語・テーマ・通知設定のうち変更できる項目 */
export type UserSettingsUpdate = Partial<
    Pick<
        User,
        | "locale"
        | "theme"
        | "notificationGerira"
        | "notificationGeriraMode"
        | "notificationMyoshiStartProgram"
        | "notificationMyoshiCreateProgram"
    >
>;

/** ユーザーの設定を更新する。ユーザーがいなければ null */
export async function updateUserSettings(userId: string, data: UserSettingsUpdate): Promise<User | null> {
    try {
        return await prisma.user.update({ where: { id: userId }, data });
    } catch (error) {
        if (isNotFound(error)) return null;
        throw error;
    }
}

/**
 * Auth0 と DB からユーザーを削除する。ユーザーがいなければ false。
 * Auth0 の削除に失敗したら DB は消さずに例外を投げる。
 */
export async function deleteUser(userId: string): Promise<boolean> {
    const user = await prisma.user.findUnique({ where: { id: userId }, select: { email: true } });
    if (!user) return false;

    await deleteAuth0UsersByEmail(user.email);

    try {
        await prisma.user.delete({ where: { id: userId } });
    } catch (error) {
        if (isNotFound(error)) return false;
        throw error;
    }
    return true;
}

/** お気に入りタレントを order 順に取得する。ユーザーがいなければ null */
export async function listFavoriteTalents(userId: string): Promise<TalentSummary[] | null> {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            favoriteTalents: {
                select: { talent: { select: talentSummarySelect } },
                orderBy: { order: "asc" },
            },
        },
    });
    return user ? user.favoriteTalents.map((f) => f.talent) : null;
}

export type ReplaceFavoriteTalentsResult =
    | { ok: true; talents: TalentSummary[] }
    | { ok: false; reason: "user_not_found" | "talent_not_found" };

/**
 * お気に入りタレントを置き換え、タレント用通知トピックの購読を合わせる。
 * 番組の通知トピックの購読はそのまま残す。
 */
export async function replaceFavoriteTalents(
    userId: string,
    talentIds: number[]
): Promise<ReplaceFavoriteTalentsResult> {
    const [user, talentCount] = await Promise.all([
        prisma.user.findUnique({ where: { id: userId }, select: { id: true } }),
        prisma.talent.count({ where: { id: { in: talentIds } } }),
    ]);
    if (!user) return { ok: false, reason: "user_not_found" };
    if (talentCount !== talentIds.length) return { ok: false, reason: "talent_not_found" };

    await prisma.$transaction(async (tx) => {
        await tx.favoriteTalentsOnUsers.deleteMany({ where: { userId } });
        await tx.favoriteTalentsOnUsers.createMany({
            data: talentIds.map((talentId, order) => ({ userId, talentId, order })),
        });

        const currentTalentTopics = await tx.webPushTopic.findMany({
            where: { users: { some: { id: userId } }, topic: { startsWith: TALENT_TOPIC_PREFIX } },
            select: { id: true },
        });
        const newTalentTopics = await tx.webPushTopic.findMany({
            where: { topic: { in: talentIds.map(talentTopicName) } },
            select: { id: true },
        });
        await tx.user.update({
            where: { id: userId },
            data: { topics: { disconnect: currentTalentTopics, connect: newTalentTopics } },
        });
    });

    return { ok: true, talents: (await listFavoriteTalents(userId)) ?? [] };
}

/**
 * サイドバー用に、お気に入りタレントと直近の配信（担当番組・コラボ出演番組）を取得する。
 * ユーザーがいなければ空配列。
 */
export async function listFavoriteTalentsActivity(userId: string, scheduledBefore: Date): Promise<SidebarTalent[]> {
    const upcomingProgramArgs = {
        where: { actualEndTime: null, scheduledStartTime: { lt: scheduledBefore } },
        orderBy: { scheduledStartTime: "asc" },
        take: 1,
    } satisfies Prisma.ProgramFindManyArgs;

    const favorites = await prisma.favoriteTalentsOnUsers.findMany({
        where: { userId },
        orderBy: { order: "asc" },
        select: {
            talent: {
                include: {
                    programs: upcomingProgramArgs,
                    colaboPrograms: upcomingProgramArgs,
                    ytChannels: mainYouTubeChannelArgs,
                },
            },
        },
    });

    return favorites.map(({ talent }) =>
        toSidebarTalent(talent, talent.programs[0] ?? null, talent.colaboPrograms[0] ?? null)
    );
}

/** 購読中の通知トピックIDを取得する。ユーザーがいなければ null */
export async function listUserTopicIds(userId: string): Promise<string[] | null> {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { topics: { select: { id: true } } },
    });
    return user ? user.topics.map((t) => t.id) : null;
}

/** 通知トピックを購読する。ユーザーかトピックがなければ false */
export async function subscribeTopic(userId: string, topicId: string): Promise<boolean> {
    try {
        await prisma.user.update({ where: { id: userId }, data: { topics: { connect: { id: topicId } } } });
        return true;
    } catch (error) {
        if (isNotFound(error)) return false;
        throw error;
    }
}

/** 通知トピックの購読をやめる。ユーザーがいなければ false */
export async function unsubscribeTopic(userId: string, topicId: string): Promise<boolean> {
    try {
        await prisma.user.update({ where: { id: userId }, data: { topics: { disconnect: { id: topicId } } } });
        return true;
    } catch (error) {
        if (isNotFound(error)) return false;
        throw error;
    }
}

/** Web Push の購読情報を endpoint で登録・上書きする。ユーザーがいなければ false */
export async function upsertWebPushSubscription(
    userId: string,
    subscription: Pick<Prisma.WebPushSubscriptionUncheckedCreateInput, "endpoint" | "p256dh" | "auth">
): Promise<boolean> {
    const data = { ...subscription, userId };
    try {
        await prisma.webPushSubscription.upsert({
            where: { endpoint: subscription.endpoint },
            create: data,
            update: data,
        });
        return true;
    } catch (error) {
        // 外部キー違反（ユーザーがいない）
        if (isKnownError(error) === "P2003") return false;
        throw error;
    }
}

//==================== 管理画面 ====================//

/** ユーザー一覧を取得する（登録順） */
export async function listUsers(): Promise<User[]> {
    return prisma.user.findMany({ orderBy: [{ createdAt: "asc" }, { id: "asc" }] });
}

/** ユーザーを取得する */
export async function getUserById(userId: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { id: userId } });
}
