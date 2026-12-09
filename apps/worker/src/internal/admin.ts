/**
 * 管理用の内部API（/internal/v1/admin）。apps/admin から呼ばれる。
 * すべてのエンドポイントで、Auth0 のアクセストークンに権限 `admin` が必要（./auth.ts の requireAdmin）。
 *
 * Hono RPC で型を共有するため、ルートは必ずメソッドチェーンで定義すること。
 * 静的なパス（/talents/export など）はパラメータ付きのパスより先に定義する。
 */
import { Hono } from "hono";
import { z } from "zod";

import { createChannelFromUrl, deleteChannel, getChannel, listChannelsByTalent } from "../services/channel.js";
import { deleteProgram, getProgramDetail, listProgramsForAdmin } from "../services/program.js";
import {
    createTalent,
    deleteTalent,
    exportTalentsForHoloRelationMap,
    getTalent,
    listTalentsForAdmin,
    type SaveTalentResult,
    updateTalent,
} from "../services/talent.js";
import { getUserById, listUsers } from "../services/user.js";
import { error, errorWithMessage, requireAdmin } from "./auth.js";
import { positiveIntSchema, programIdParam, programStatusSchema, talentIdParam, validate } from "./validation.js";
import type { Context } from "hono";

//==================== 入力スキーマ ====================//

/** 一覧のページ指定（page は 1 始まり） */
const pageQuery = {
    page: z.coerce.number().int().min(1).default(1),
    pageSize: z.coerce.number().int().min(1).max(100).default(10),
};

/** 番組一覧の並べ替え。カンマ区切りで、先頭に - を付けると降順（例: `-status,scheduledStartTime`） */
const programSortSchema = z
    .string()
    .regex(/^-?(scheduledStartTime|status)(,-?(scheduledStartTime|status))*$/)
    .transform((value) =>
        value.split(",").map((item) => ({
            field: item.replace(/^-/, "") as "scheduledStartTime" | "status",
            desc: item.startsWith("-"),
        }))
    );

/** 日付（YYYY-MM-DD）。既存のデータに合わせて日本時間の 0 時として保存する */
const dateSchema = z.iso.date().transform((value) => new Date(`${value}T00:00:00+09:00`));

const talentInputSchema = z.strictObject({
    nameJp: z.string().trim().min(1),
    nameEn: z.string().trim().min(1),
    birthday: dateSchema,
    debut: dateSchema,
    youtubeChannelUrl: z.url(),
    isGraduated: z.boolean(),
    isGroup: z.boolean(),
});

const talentChannelParam = z.object({ talentId: positiveIntSchema, channelId: positiveIntSchema });

//==================== エラー ====================//

/** タレントの保存に失敗した理由をレスポンスにする */
function saveTalentError(c: Context, reason: Extract<SaveTalentResult, { ok: false }>["reason"]) {
    switch (reason) {
        case "not_found":
            return error(c, 404);
        case "channel_not_found":
            return errorWithMessage(c, 400, "YouTubeチャンネルが見つかりませんでした。URLを確認してください。");
        case "duplicate_name":
            return errorWithMessage(c, 409, "同じ名前（またはチャンネル）のタレントがすでに登録されています。");
    }
}

//==================== ルート ====================//

export const adminApi = new Hono()
    .use(requireAdmin)

    /** ログイン中の管理者。admin がログイン時・トークン更新時に権限を確認するのに使う */
    .get("/session", (c) => {
        const { sub, email } = c.var.tokenUser;
        return c.json({ sub, email }, 200);
    })

    //---------- programs ----------//
    .get(
        "/programs",
        validate(
            "query",
            z.object({
                ...pageQuery,
                title: z.string().optional(),
                status: programStatusSchema.optional(),
                talentId: positiveIntSchema.optional(),
                colaboTalentId: positiveIntSchema.optional(),
                sort: programSortSchema.optional(),
            })
        ),
        async (c) => {
            const { sort, ...query } = c.req.valid("query");
            const result = await listProgramsForAdmin({ ...query, sort: sort ?? [] });
            return c.json(result, 200);
        }
    )
    .get("/programs/:programId", validate("param", programIdParam), async (c) => {
        const program = await getProgramDetail(c.req.valid("param").programId);
        if (!program) return error(c, 404);
        return c.json(program, 200);
    })
    .delete("/programs/:programId", validate("param", programIdParam), async (c) => {
        const deleted = await deleteProgram(c.req.valid("param").programId);
        if (!deleted) return error(c, 404);
        return c.body(null, 204);
    })

    //---------- talents ----------//
    .get(
        "/talents",
        validate(
            "query",
            z.object({
                ...pageQuery,
                nameJp: z.string().optional(),
                colaboProgramId: positiveIntSchema.optional(),
            })
        ),
        async (c) => {
            const result = await listTalentsForAdmin(c.req.valid("query"));
            return c.json(result, 200);
        }
    )
    .post("/talents", validate("json", talentInputSchema), async (c) => {
        const result = await createTalent(c.req.valid("json"));
        if (!result.ok) return saveTalentError(c, result.reason);
        return c.json(result.talent, 201);
    })
    .get("/talents/export", async (c) => {
        const talents = await exportTalentsForHoloRelationMap();
        return c.json({ talents }, 200);
    })
    .get("/talents/:talentId", validate("param", talentIdParam), async (c) => {
        const talent = await getTalent(c.req.valid("param").talentId);
        if (!talent) return error(c, 404);
        return c.json(talent, 200);
    })
    .put("/talents/:talentId", validate("param", talentIdParam), validate("json", talentInputSchema), async (c) => {
        const result = await updateTalent(c.req.valid("param").talentId, c.req.valid("json"));
        if (!result.ok) return saveTalentError(c, result.reason);
        return c.json(result.talent, 200);
    })
    .delete("/talents/:talentId", validate("param", talentIdParam), async (c) => {
        const deleted = await deleteTalent(c.req.valid("param").talentId);
        if (!deleted) return error(c, 404);
        return c.body(null, 204);
    })
    .get("/talents/:talentId/channels", validate("param", talentIdParam), async (c) => {
        const channels = await listChannelsByTalent(c.req.valid("param").talentId);
        return c.json({ channels }, 200);
    })
    .post(
        "/talents/:talentId/channels",
        validate("param", talentIdParam),
        validate("json", z.strictObject({ url: z.url() })),
        async (c) => {
            const result = await createChannelFromUrl(c.req.valid("param").talentId, c.req.valid("json").url);
            if (result.ok) return c.json(result.channel, 201);
            switch (result.reason) {
                case "talent_not_found":
                    return error(c, 404);
                case "unsupported_url":
                    return errorWithMessage(
                        c,
                        400,
                        "対応していないURLです。YouTube・Twitch・ツイキャスのチャンネルURLを入力してください。"
                    );
                case "channel_not_found":
                    return errorWithMessage(c, 400, "チャンネルが見つかりませんでした。URLを確認してください。");
                case "already_registered":
                    return errorWithMessage(c, 409, "このチャンネルは別のタレントに登録されています。");
            }
        }
    )

    .get("/talents/:talentId/channels/:channelId", validate("param", talentChannelParam), async (c) => {
        const { talentId, channelId } = c.req.valid("param");
        const channel = await getChannel(talentId, channelId);
        if (!channel) return error(c, 404);
        return c.json(channel, 200);
    })
    .delete("/talents/:talentId/channels/:channelId", validate("param", talentChannelParam), async (c) => {
        const { talentId, channelId } = c.req.valid("param");
        const deleted = await deleteChannel(talentId, channelId);
        if (!deleted) return error(c, 404);
        return c.body(null, 204);
    })

    //---------- users ----------//
    .get("/users", async (c) => {
        const users = await listUsers();
        return c.json({ users }, 200);
    })
    .get("/users/:userId", validate("param", z.object({ userId: z.string().min(1) })), async (c) => {
        const user = await getUserById(c.req.valid("param").userId);
        if (!user) return error(c, 404);
        return c.json(user, 200);
    });
