/**
 * 内部API（/internal/v1）。apps/web などから DB へのアクセスを肩代わりする。
 * 仕様は openapi/internal-api.yaml を参照。認証は ./auth.ts を参照。
 *
 * Hono RPC で型を共有するため、ルートは必ずメソッドチェーンで定義すること。
 * 静的なパス（/programs/recommended など）はパラメータ付きのパスより先に定義する。
 */
import { Hono } from "hono";
import { HTTPException } from "hono/http-exception";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { Logger, ILogObj } from "tslog";

import {
    getProgramForPlayer,
    getProgramStatus,
    getRecommendedProgram,
    getTotalLiveViewers,
    listPrograms,
} from "../services/program.js";
import { getTalentCard, listRecommendedTalents, listTalents } from "../services/talent.js";
import {
    deleteUser,
    listFavoriteTalents,
    listFavoriteTalentsActivity,
    listUserTopicIds,
    replaceFavoriteTalents,
    subscribeTopic,
    syncUser,
    unsubscribeTopic,
    updateUserSettings,
    upsertWebPushSubscription,
} from "../services/user.js";
import { ProgramStatus } from "../services/shared.js";
import { error, internalTokenAuth, optionalUser, requireToken, requireUser } from "./auth.js";

const log: Logger<ILogObj> = new Logger({ name: "internal-api" });

/** zod で検証し、失敗したら共通のエラー形式で 400 を返す */
const validate = <T extends "query" | "param" | "json", S extends z.ZodType>(target: T, schema: S) =>
    zValidator(target, schema, (result, c) => {
        if (!result.success) return error(c, 400);
    });

//==================== 入力スキーマ ====================//

const idListSchema = z
    .string()
    .regex(/^\d+(,\d+)*$/)
    .transform((value) => value.split(",").map(Number));
const booleanQuerySchema = z.enum(["true", "false"]).transform((value) => value === "true");
const programStatusSchema = z.coerce
    .number()
    .pipe(z.union([z.literal(ProgramStatus.Scheduled), z.literal(ProgramStatus.Live), z.literal(ProgramStatus.Ended)]));
const positiveIntSchema = z.coerce.number().int().positive();

const programIdParam = z.object({ programId: positiveIntSchema });
const talentIdParam = z.object({ talentId: positiveIntSchema });

//==================== ルート ====================//

export const internalApi = new Hono()
    .use(internalTokenAuth)

    //---------- programs ----------//
    .get(
        "/programs",
        validate(
            "query",
            z.object({
                status: programStatusSchema,
                scheduledBefore: z.iso.datetime({ offset: true }).transform((v) => new Date(v)).optional(),
                sort: z
                    .enum(["scheduledStartTime", "-scheduledStartTime", "actualEndTime", "-actualEndTime"])
                    .default("scheduledStartTime"),
                limit: z.coerce.number().int().min(1).max(500).optional(),
            })
        ),
        async (c) => {
            const programs = await listPrograms(c.req.valid("query"));
            return c.json({ programs }, 200);
        }
    )
    .get(
        "/programs/recommended",
        optionalUser,
        validate("query", z.object({ omit: idListSchema.optional() })),
        async (c) => {
            const { omit } = c.req.valid("query");
            const result = await getRecommendedProgram({ userId: c.var.user?.id, omitProgramIds: omit ?? [] });
            return c.json(result, 200);
        }
    )
    .get("/programs/live/viewers", async (c) => {
        return c.json({ total: await getTotalLiveViewers() }, 200);
    })
    .get("/programs/:programId", validate("param", programIdParam), async (c) => {
        const program = await getProgramForPlayer(c.req.valid("param").programId);
        if (!program) return error(c, 404);
        return c.json(program, 200);
    })
    .get("/programs/:programId/status", validate("param", programIdParam), async (c) => {
        const program = await getProgramStatus(c.req.valid("param").programId);
        if (!program) return error(c, 404);
        return c.json(program, 200);
    })

    //---------- talents ----------//
    .get(
        "/talents",
        validate(
            "query",
            z.object({
                isGroup: booleanQuerySchema.optional(),
                isGraduated: booleanQuerySchema.optional(),
                sort: z.enum(["nameJp", "nameEn"]).default("nameJp"),
            })
        ),
        async (c) => {
            const talents = await listTalents(c.req.valid("query"));
            return c.json({ talents, size: talents.length }, 200);
        }
    )
    .get(
        "/talents/recommended",
        validate(
            "query",
            z.object({
                size: z.coerce.number().int().min(0).max(50).default(15),
                omitTalentIds: idListSchema.optional(),
            })
        ),
        async (c) => {
            const { size, omitTalentIds } = c.req.valid("query");
            const talents = await listRecommendedTalents(size, omitTalentIds ?? []);
            return c.json({ talents }, 200);
        }
    )
    .get("/talents/:talentId", validate("param", talentIdParam), async (c) => {
        const talent = await getTalentCard(c.req.valid("param").talentId);
        if (!talent) return error(c, 404);
        return c.json(talent, 200);
    })

    //---------- me（ログイン中のユーザー自身） ----------//
    .post(
        "/me/sync",
        requireToken,
        validate(
            "json",
            z.strictObject({
                name: z.string().nullable().optional(),
                icon: z.string().nullable().optional(),
            })
        ),
        async (c) => {
            const { name, icon } = c.req.valid("json");
            // email は必ずトークンから取る
            const user = await syncUser({ email: c.var.tokenUser.email, name: name ?? null, icon: icon ?? null });
            return c.json(user, 200);
        }
    )
    .get("/me", requireUser, async (c) => {
        return c.json(c.var.user, 200);
    })
    .patch(
        "/me",
        requireUser,
        validate(
            "json",
            z
                .strictObject({
                    locale: z.string().min(1),
                    theme: z.enum(["light", "dark"]),
                    notificationGerira: z.boolean(),
                    notificationGeriraMode: z.enum(["all", "myoshi"]),
                    notificationMyoshiStartProgram: z.boolean(),
                    notificationMyoshiCreateProgram: z.boolean(),
                })
                .partial()
                .refine((value) => Object.keys(value).length > 0)
        ),
        async (c) => {
            const user = await updateUserSettings(c.var.user.id, c.req.valid("json"));
            if (!user) return error(c, 404);
            return c.json(user, 200);
        }
    )
    .delete("/me", requireUser, async (c) => {
        try {
            const deleted = await deleteUser(c.var.user.id);
            if (!deleted) return error(c, 404);
        } catch (err) {
            log.error("Failed to delete user:", err);
            return error(c, 500);
        }
        return c.body(null, 204);
    })
    .get("/me/favorite-talents", requireUser, async (c) => {
        const talents = await listFavoriteTalents(c.var.user.id);
        if (!talents) return error(c, 404);
        return c.json({ talents, size: talents.length }, 200);
    })
    .put(
        "/me/favorite-talents",
        requireUser,
        validate(
            "json",
            z.object({
                talentIds: z
                    .array(positiveIntSchema)
                    .max(5)
                    .refine((ids) => new Set(ids).size === ids.length),
            })
        ),
        async (c) => {
            const result = await replaceFavoriteTalents(c.var.user.id, c.req.valid("json").talentIds);
            if (!result.ok) return error(c, result.reason === "user_not_found" ? 404 : 400);
            return c.json({ talents: result.talents, size: result.talents.length }, 200);
        }
    )
    .get(
        "/me/favorite-talents/activity",
        requireUser,
        validate(
            "query",
            z.object({ scheduledBefore: z.iso.datetime({ offset: true }).transform((v) => new Date(v)) })
        ),
        async (c) => {
            const talents = await listFavoriteTalentsActivity(c.var.user.id, c.req.valid("query").scheduledBefore);
            return c.json({ talents }, 200);
        }
    )
    .get("/me/topics", requireUser, async (c) => {
        const topicIds = await listUserTopicIds(c.var.user.id);
        if (!topicIds) return error(c, 404);
        return c.json({ topicIds }, 200);
    })
    .put("/me/topics/:topicId", requireUser, validate("param", z.object({ topicId: z.string().min(1) })), async (c) => {
        if (!(await subscribeTopic(c.var.user.id, c.req.valid("param").topicId))) return error(c, 404);
        return c.body(null, 204);
    })
    .delete(
        "/me/topics/:topicId",
        requireUser,
        validate("param", z.object({ topicId: z.string().min(1) })),
        async (c) => {
            if (!(await unsubscribeTopic(c.var.user.id, c.req.valid("param").topicId))) return error(c, 404);
            return c.body(null, 204);
        }
    )
    .put(
        "/me/web-push-subscriptions",
        requireUser,
        validate(
            "json",
            z.object({ endpoint: z.string().min(1), p256dh: z.string().min(1), auth: z.string().min(1) })
        ),
        async (c) => {
            const ok = await upsertWebPushSubscription(c.var.user.id, c.req.valid("json"));
            if (!ok) return error(c, 404);
            return c.body(null, 204);
        }
    )

    //---------- 想定外のエラー ----------//
    .onError((err, c) => {
        // 認証エラーなど、ミドルウェアが意図して投げたものはそのまま返す
        if (err instanceof HTTPException) return err.getResponse();
        log.error("Internal API error:", err);
        return error(c, 500);
    });

export type InternalApi = typeof internalApi;
