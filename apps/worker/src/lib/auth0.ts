import { createRemoteJWKSet, errors, jwtVerify } from "jose";
import env from "../env.js";
import { keyv } from "./keyv.js";

//==================== アクセストークンの検証 ====================//

/** Auth0 の post-login Action でアクセストークンに追加している独自クレームの接頭辞 */
const CLAIM_NAMESPACE = "https://holoyotei/";

const issuer = `https://${env.AUTH0_DOMAIN}/`;
// 公開鍵は jose がキャッシュし、未知の鍵 ID が来たときだけ取り直す
const jwks = createRemoteJWKSet(new URL(".well-known/jwks.json", issuer));

/** 検証済みのアクセストークンから取り出したユーザー情報 */
export type AccessTokenUser = {
    sub: string;
    email: string;
    emailVerified: boolean;
    /** Auth0 の RBAC で付与された権限（内部APIの「Add Permissions in the Access Token」で入る） */
    permissions: string[];
};

/**
 * Auth0 のアクセストークンを検証する（署名・alg・iss・aud・exp）。
 * トークンが不正なら null を返す。公開鍵の取得失敗など、トークン以外の原因の失敗は例外を投げる。
 */
export async function verifyAccessToken(token: string): Promise<AccessTokenUser | null> {
    try {
        const { payload } = await jwtVerify(token, jwks, {
            issuer,
            audience: env.AUTH0_AUDIENCE!,
            algorithms: ["RS256"],
        });

        const email = payload[`${CLAIM_NAMESPACE}email`];
        const emailVerified = payload[`${CLAIM_NAMESPACE}email_verified`];
        if (typeof payload.sub !== "string" || typeof email !== "string" || email === "") {
            return null;
        }
        const permissions = Array.isArray(payload.permissions)
            ? payload.permissions.filter((p): p is string => typeof p === "string")
            : [];
        return { sub: payload.sub, email, emailVerified: emailVerified === true, permissions };
    } catch (error) {
        // 公開鍵の取得がタイムアウトしたのはトークンのせいではない
        if (error instanceof errors.JWKSTimeout) throw error;
        if (error instanceof errors.JOSEError) return null;
        throw error;
    }
}

//==================== Management API ====================//

const MANAGEMENT_TOKEN_CACHE_KEY = "auth0_management_token";

// Management API のトークンは Management API と同じテナントのドメインで発行する
// （AUTH0_MANAGEMENT_API = https://{tenant}.jp.auth0.com/api/v2）
const managementApiUrl = new URL(env.AUTH0_MANAGEMENT_API!);
const tokenEndpoint = `${managementApiUrl.origin}/oauth/token`;
const managementApiBase = env.AUTH0_MANAGEMENT_API!.replace(/\/$/, "");

/**
 * Auth0 Management API のアクセストークンを取得する。
 * 有効期限の1分前まで Redis にキャッシュする。
 */
export async function getManagementToken(): Promise<string> {
    const cached = await keyv.get<string>(MANAGEMENT_TOKEN_CACHE_KEY);
    if (cached) return cached;

    const res = await fetch(tokenEndpoint, {
        method: "POST",
        headers: { "content-type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
            grant_type: "client_credentials",
            client_id: env.AUTH0_CLIENT_ID!,
            client_secret: env.AUTH0_CLIENT_SECRET!,
            audience: managementApiBase + "/",
        }),
    });

    if (!res.ok) {
        throw new Error(`Failed to get Auth0 management token: ${res.status} ${await res.text()}`);
    }

    const data = (await res.json()) as { access_token: string; expires_in: number };
    await keyv.set(MANAGEMENT_TOKEN_CACHE_KEY, data.access_token, data.expires_in * 1000 - 60_000);
    return data.access_token;
}

/**
 * email が一致する Auth0 のユーザーをすべて削除する。該当がなければ何もしない。
 */
export async function deleteAuth0UsersByEmail(email: string): Promise<void> {
    const token = await getManagementToken();
    const headers = { Authorization: `Bearer ${token}` };

    const res = await fetch(`${managementApiBase}/users-by-email?email=${encodeURIComponent(email)}`, { headers });
    if (!res.ok) {
        throw new Error(`Failed to fetch Auth0 users by email: ${res.status} ${await res.text()}`);
    }
    const users = (await res.json()) as { user_id: string }[];

    for (const user of users) {
        const del = await fetch(`${managementApiBase}/users/${encodeURIComponent(user.user_id)}`, {
            method: "DELETE",
            headers,
        });
        if (!del.ok) {
            throw new Error(`Failed to delete Auth0 user: ${del.status} ${await del.text()}`);
        }
    }
}
