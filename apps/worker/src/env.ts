import dotenv from "dotenv";
dotenv.config();
// Bull Board（/admin/queues）の Basic 認証。公開されるサーバーのため既定値は置かず必須にする
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const API_PORT = Number(process.env.API_PORT) || 3000;

// Redis
const REDIS_URL = process.env.REDIS_URL;

// PubSubHubbub
const API_HOST = process.env.API_HOST;
const PUBSUBHUBBUB_SECRET = process.env.PUBSUBHUBBUB_SECRET;

// YouTube Data API
const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;

// Web Push
const VAPID_PUBLIC_KEY = process.env.VAPID_PUBLIC_KEY;
const VAPID_PRIVATE_KEY = process.env.VAPID_PRIVATE_KEY;

// Twitch API（@holoyotei/twitch も直接読む）
const TWITCH_CLIENT_ID = process.env.TWITCH_CLIENT_ID;
const TWITCH_CLIENT_SECRET = process.env.TWITCH_CLIENT_SECRET;
const TWITCH_EVENTSUB_SECRET = process.env.TWITCH_EVENTSUB_SECRET;

// 内部API（apps/web などから呼ばれる）
const INTERNAL_API_TOKEN = process.env.INTERNAL_API_TOKEN;

// Auth0（内部APIのアクセストークン検証）
const AUTH0_DOMAIN = process.env.AUTH0_DOMAIN;
const AUTH0_AUDIENCE = process.env.AUTH0_AUDIENCE;

// Auth0 Management API（ユーザー削除に使う）
const AUTH0_CLIENT_ID = process.env.AUTH0_CLIENT_ID;
const AUTH0_CLIENT_SECRET = process.env.AUTH0_CLIENT_SECRET;
const AUTH0_MANAGEMENT_API = process.env.AUTH0_MANAGEMENT_API;

// TwitCasting API
const TWICAS_CLIENT_ID = process.env.TWICAS_CLIENT_ID;
const TWICAS_CLIENT_SECRET = process.env.TWICAS_CLIENT_SECRET;
const TWICAS_WEBHOOK_SIGNAITURE = process.env.TWICAS_WEBHOOK_SIGNAITURE;

// Validation
if (!ADMIN_PASSWORD) {
    throw new Error("ADMIN_PASSWORD is not set");
}
if (!REDIS_URL) {
    throw new Error("REDIS_URL is not set");
}
if (!API_HOST) {
    throw new Error("API_HOST is not set");
}
if (!PUBSUBHUBBUB_SECRET) {
    throw new Error("PUBSUBHUBBUB_SECRET is not set");
}
if (!YOUTUBE_API_KEY) {
    throw new Error("YOUTUBE_API_KEY is not set");
}
if (!VAPID_PUBLIC_KEY) {
    throw new Error("VAPID_PUBLIC_KEY is not set");
}
if (!VAPID_PRIVATE_KEY) {
    throw new Error("VAPID_PRIVATE_KEY is not set");
}
if (!TWITCH_CLIENT_ID) {
    throw new Error("TWITCH_CLIENT_ID is not set");
}
if (!TWITCH_CLIENT_SECRET) {
    throw new Error("TWITCH_CLIENT_SECRET is not set");
}
if (!TWITCH_EVENTSUB_SECRET) {
    throw new Error("TWITCH_EVENTSUB_SECRET is not set");
}
if (!TWICAS_CLIENT_ID) {
    throw new Error("TWICAS_CLIENT_ID is not set");
}
if (!TWICAS_CLIENT_SECRET) {
    throw new Error("TWICAS_CLIENT_SECRET is not set");
}
if (!TWICAS_WEBHOOK_SIGNAITURE) {
    throw new Error("TWICAS_WEBHOOK_SIGNAITURE is not set");
}
if (!INTERNAL_API_TOKEN) {
    throw new Error("INTERNAL_API_TOKEN is not set");
}
if (!AUTH0_DOMAIN) {
    throw new Error("AUTH0_DOMAIN is not set");
}
if (!AUTH0_AUDIENCE) {
    throw new Error("AUTH0_AUDIENCE is not set");
}
if (!AUTH0_CLIENT_ID) {
    throw new Error("AUTH0_CLIENT_ID is not set");
}
if (!AUTH0_CLIENT_SECRET) {
    throw new Error("AUTH0_CLIENT_SECRET is not set");
}
if (!AUTH0_MANAGEMENT_API) {
    throw new Error("AUTH0_MANAGEMENT_API is not set");
}
/** API_HOST が手元の環境（外部からのコールバックを受けられない）か。ポート付きでもよい */
export const IS_LOCAL_API_HOST = ["localhost", "127.0.0.1", "[::1]"].includes(API_HOST.replace(/:\d+$/, ""));

export default {
    ADMIN_PASSWORD,
    API_PORT,
    REDIS_URL,
    API_HOST,
    PUBSUBHUBBUB_SECRET,
    YOUTUBE_API_KEY,
    VAPID_PUBLIC_KEY,
    VAPID_PRIVATE_KEY,
    TWITCH_CLIENT_ID,
    TWITCH_CLIENT_SECRET,
    TWITCH_EVENTSUB_SECRET,
    TWICAS_CLIENT_ID,
    TWICAS_CLIENT_SECRET,
    TWICAS_WEBHOOK_SIGNAITURE,
    INTERNAL_API_TOKEN,
    AUTH0_DOMAIN,
    AUTH0_AUDIENCE,
    AUTH0_CLIENT_ID,
    AUTH0_CLIENT_SECRET,
    AUTH0_MANAGEMENT_API,
};
