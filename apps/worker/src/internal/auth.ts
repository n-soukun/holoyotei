/**
 * 内部APIの認証ミドルウェア。
 * - 呼び出し元アプリ：`X-Internal-Token` の共有シークレット（すべてのエンドポイント）
 * - ユーザー：`Authorization: Bearer <Auth0 のアクセストークン>`
 */
import { timingSafeEqual } from "node:crypto";
import type { Context } from "hono";
import { createMiddleware } from "hono/factory";
import type { User } from "@holoyotei/db";

import env from "../env.js";
import { type AccessTokenUser, verifyAccessToken } from "../lib/auth0.js";
import { findUserByEmail } from "../services/user.js";

//==================== エラーレスポンス ====================//

export const errorMessages = {
    400: "Bad Request",
    401: "Unauthorized",
    403: "Forbidden",
    404: "Not Found",
    409: "Conflict",
    500: "Internal Server Error",
} as const;
export type ErrorStatus = keyof typeof errorMessages;

export const errorBody = <S extends ErrorStatus>(status: S) => ({
    status: "error" as const,
    message: errorMessages[status],
});
export const error = <S extends ErrorStatus>(c: Context, status: S) => c.json(errorBody(status), status);

/** 管理画面に表示する理由付きのエラー */
export const errorWithMessage = <S extends 400 | 404 | 409>(c: Context, status: S, message: string) =>
    c.json({ status: "error" as const, message }, status);

//==================== 呼び出し元アプリ ====================//

const internalToken = Buffer.from(env.INTERNAL_API_TOKEN!);

/** `X-Internal-Token` が `INTERNAL_API_TOKEN` と一致するか確かめる */
export const internalTokenAuth = createMiddleware(async (c, next) => {
    const given = Buffer.from(c.req.header("X-Internal-Token") ?? "");
    if (given.length !== internalToken.length || !timingSafeEqual(given, internalToken)) {
        return error(c, 401);
    }
    await next();
});

//==================== ユーザー ====================//

type TokenCheck = { ok: true; tokenUser: AccessTokenUser | null } | { ok: false; status: 401 | 403 };

/** Authorization ヘッダーのアクセストークンを検証する。ヘッダーがなければ tokenUser は null */
async function checkAccessToken(c: Context): Promise<TokenCheck> {
    const header = c.req.header("Authorization");
    if (header === undefined) return { ok: true, tokenUser: null };

    const match = /^Bearer\s+(\S+)$/i.exec(header);
    if (!match?.[1]) return { ok: false, status: 401 };

    const tokenUser = await verifyAccessToken(match[1]);
    if (!tokenUser) return { ok: false, status: 401 };
    if (!tokenUser.emailVerified) return { ok: false, status: 403 };
    return { ok: true, tokenUser };
}

/**
 * ユーザーのトークンが必須。DB にユーザーがいなくてもよい（`POST /me/sync` 用）。
 * `c.var.tokenUser` にトークンのユーザー情報を入れる。
 */
export const requireToken = createMiddleware<{ Variables: { tokenUser: AccessTokenUser } }>(async (c, next) => {
    const result = await checkAccessToken(c);
    if (!result.ok) return error(c, result.status);
    if (!result.tokenUser) return error(c, 401);
    c.set("tokenUser", result.tokenUser);
    await next();
});

/**
 * ユーザーのトークンが必須で、DB にユーザーがいること（`/me` 以下）。
 * `c.var.user` に DB のユーザーを入れる。
 */
export const requireUser = createMiddleware<{ Variables: { user: User } }>(async (c, next) => {
    const result = await checkAccessToken(c);
    if (!result.ok) return error(c, result.status);
    if (!result.tokenUser) return error(c, 401);

    const user = await findUserByEmail(result.tokenUser.email);
    if (!user) return error(c, 404);
    c.set("user", user);
    await next();
});

/** 管理用の内部API（/admin 以下）を呼ぶのに必要な Auth0 の権限 */
export const ADMIN_PERMISSION = "admin";

/**
 * 管理者のトークンが必須（/admin 以下）。権限 `admin` がなければ 403 を返す。
 * DB のユーザーは見ない（管理者が web のユーザーでなくてもよい）。
 * `c.var.tokenUser` にトークンのユーザー情報を入れる。
 */
export const requireAdmin = createMiddleware<{ Variables: { tokenUser: AccessTokenUser } }>(async (c, next) => {
    const result = await checkAccessToken(c);
    if (!result.ok) return error(c, result.status);
    if (!result.tokenUser) return error(c, 401);
    if (!result.tokenUser.permissions.includes(ADMIN_PERMISSION)) return error(c, 403);
    c.set("tokenUser", result.tokenUser);
    await next();
});

/**
 * ユーザーのトークンは任意。送られた場合は検証し、不正なら 401 / 403 を返す。
 * `c.var.user` に DB のユーザー（いなければ null）を入れる。
 */
export const optionalUser = createMiddleware<{ Variables: { user: User | null } }>(async (c, next) => {
    const result = await checkAccessToken(c);
    if (!result.ok) return error(c, result.status);
    c.set("user", result.tokenUser ? await findUserByEmail(result.tokenUser.email) : null);
    await next();
});
