/**
 * 内部API（/internal/v1）。apps/web などから DB へのアクセスを肩代わりする。
 * 仕様は openapi/internal-api.yaml を参照。
 *
 * Hono RPC で型を共有するため、ルートは必ずメソッドチェーンで定義すること。
 * 静的なパス（/programs/recommended など）はパラメータ付きのパスより先に定義する。
 */
import { Hono } from "hono";
import type { Context } from "hono";
import { bearerAuth } from "hono/bearer-auth";
import { HTTPException } from "hono/http-exception";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";
import { Logger, ILogObj } from "tslog";

import env from "../env.js";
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
    findUserByEmail,
    getUser,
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

const log: Logger<ILogObj> = new Logger({ name: "internal-api" });

//==================== エラーレスポンス ====================//

const errorMessages = {
    400: "Bad Request",
    401: "Unauthorized",
    404: "Not Found",
    500: "Internal Server Error",
} as const;
type ErrorStatus = keyof typeof errorMessages;

const errorBody = <S extends ErrorStatus>(status: S) => ({ status: "error" as const, message: errorMessages[status] });
const error = <S extends ErrorStatus>(c: Context, status: S) => c.json(errorBody(status), status);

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
const userIdParam = z.object({ userId: z.string().min(1) });
const emailSchema = z.email();

//==================== ルート ====================//

export const internalApi = new Hono()
    .use(
        bearerAuth({
            token: env.INTERNAL_API_TOKEN!,
            noAuthenticationHeader: { message: errorBody(401) },
            // Authorization ヘッダーの形式が不正なときは 400 になる
            invalidAuthenticationHeader: { message: errorBody(400) },
            invalidToken: { message: errorBody(401) },
        })
    )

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
        validate("query", z.object({ userId: z.string().min(1).optional(), omit: idListSchema.optional() })),
        async (c) => {
            const { userId, omit } = c.req.valid("query");
            const result = await getRecommendedProgram({ userId, omitProgramIds: omit ?? [] });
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

    //---------- users ----------//
    .post(
        "/users/sync",
        validate(
            "json",
            z.object({
                email: emailSchema,
                name: z.string().nullable().optional(),
                icon: z.string().nullable().optional(),
            })
        ),
        async (c) => {
            const { email, name, icon } = c.req.valid("json");
            const user = await syncUser({ email, name: name ?? null, icon: icon ?? null });
            return c.json(user, 200);
        }
    )
    .post("/users/lookup", validate("json", z.object({ email: emailSchema })), async (c) => {
        const user = await findUserByEmail(c.req.valid("json").email);
        if (!user) return error(c, 404);
        return c.json(user, 200);
    })
    .get("/users/:userId", validate("param", userIdParam), async (c) => {
        const user = await getUser(c.req.valid("param").userId);
        if (!user) return error(c, 404);
        return c.json(user, 200);
    })
    .patch(
        "/users/:userId",
        validate("param", userIdParam),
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
            const user = await updateUserSettings(c.req.valid("param").userId, c.req.valid("json"));
            if (!user) return error(c, 404);
            return c.json(user, 200);
        }
    )
    .delete("/users/:userId", validate("param", userIdParam), async (c) => {
        try {
            const deleted = await deleteUser(c.req.valid("param").userId);
            if (!deleted) return error(c, 404);
        } catch (err) {
            log.error("Failed to delete user:", err);
            return error(c, 500);
        }
        return c.body(null, 204);
    })
    .get("/users/:userId/favorite-talents", validate("param", userIdParam), async (c) => {
        const talents = await listFavoriteTalents(c.req.valid("param").userId);
        if (!talents) return error(c, 404);
        return c.json({ talents, size: talents.length }, 200);
    })
    .put(
        "/users/:userId/favorite-talents",
        validate("param", userIdParam),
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
            const result = await replaceFavoriteTalents(c.req.valid("param").userId, c.req.valid("json").talentIds);
            if (!result.ok) return error(c, result.reason === "user_not_found" ? 404 : 400);
            return c.json({ talents: result.talents, size: result.talents.length }, 200);
        }
    )
    .get(
        "/users/:userId/favorite-talents/activity",
        validate("param", userIdParam),
        validate(
            "query",
            z.object({ scheduledBefore: z.iso.datetime({ offset: true }).transform((v) => new Date(v)) })
        ),
        async (c) => {
            const talents = await listFavoriteTalentsActivity(
                c.req.valid("param").userId,
                c.req.valid("query").scheduledBefore
            );
            return c.json({ talents }, 200);
        }
    )
    .get("/users/:userId/topics", validate("param", userIdParam), async (c) => {
        const topicIds = await listUserTopicIds(c.req.valid("param").userId);
        if (!topicIds) return error(c, 404);
        return c.json({ topicIds }, 200);
    })
    .put(
        "/users/:userId/topics/:topicId",
        validate("param", z.object({ userId: z.string().min(1), topicId: z.string().min(1) })),
        async (c) => {
            const { userId, topicId } = c.req.valid("param");
            if (!(await subscribeTopic(userId, topicId))) return error(c, 404);
            return c.body(null, 204);
        }
    )
    .delete(
        "/users/:userId/topics/:topicId",
        validate("param", z.object({ userId: z.string().min(1), topicId: z.string().min(1) })),
        async (c) => {
            const { userId, topicId } = c.req.valid("param");
            if (!(await unsubscribeTopic(userId, topicId))) return error(c, 404);
            return c.body(null, 204);
        }
    )
    .put(
        "/users/:userId/web-push-subscriptions",
        validate("param", userIdParam),
        validate(
            "json",
            z.object({ endpoint: z.string().min(1), p256dh: z.string().min(1), auth: z.string().min(1) })
        ),
        async (c) => {
            const ok = await upsertWebPushSubscription(c.req.valid("param").userId, c.req.valid("json"));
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
