interface Env {
    NODE_ENV: "development" | "production" | "test";
    INTERNAL_API_URL: string;
    INTERNAL_API_TOKEN: string;
    AUTH0_CLIENT_ID: string;
    AUTH0_CLIENT_SECRET: string;
    AUTH0_DOMAIN: string;
    AUTH0_AUDIENCE: string;
    AUTH0_CALLBACK_URL: string;
    AUTH0_RETURN_TO_URL: string;
    /** 本番で Cookie を送るドメイン（任意） */
    COOKIE_DOMAIN: string | undefined;
    COOKIE_SECRET: string;
}

const NODE_ENV = process.env.NODE_ENV || "development";
const INTERNAL_API_URL = process.env.INTERNAL_API_URL || "http://localhost:3000/internal/v1";
const INTERNAL_API_TOKEN = process.env.INTERNAL_API_TOKEN || "";
const AUTH0_CLIENT_ID = process.env.AUTH0_CLIENT_ID || "";
const AUTH0_CLIENT_SECRET = process.env.AUTH0_CLIENT_SECRET || "";
const AUTH0_DOMAIN = process.env.AUTH0_DOMAIN || "";
const AUTH0_AUDIENCE = process.env.AUTH0_AUDIENCE || "";
const AUTH0_CALLBACK_URL = process.env.AUTH0_CALLBACK_URL || "";
const AUTH0_RETURN_TO_URL = process.env.AUTH0_RETURN_TO_URL || "";
const COOKIE_DOMAIN = process.env.COOKIE_DOMAIN || undefined;
// セッション Cookie の署名に使う。既定値を置くと未設定でも起動してしまうため必須にする
const COOKIE_SECRET = process.env.COOKIE_SECRET || "";

// バリデーション
if (
    !INTERNAL_API_TOKEN ||
    !AUTH0_CLIENT_ID ||
    !AUTH0_CLIENT_SECRET ||
    !AUTH0_DOMAIN ||
    !AUTH0_AUDIENCE ||
    !AUTH0_CALLBACK_URL ||
    !AUTH0_RETURN_TO_URL ||
    !COOKIE_SECRET
) {
    throw new Error("Missing environment variables");
}
if (COOKIE_SECRET.length < 16) {
    throw new Error("COOKIE_SECRET must be at least 16 characters");
}

export const env: Env = {
    NODE_ENV: NODE_ENV as "development" | "production" | "test",
    INTERNAL_API_URL,
    INTERNAL_API_TOKEN,
    AUTH0_CLIENT_ID,
    AUTH0_CLIENT_SECRET,
    AUTH0_DOMAIN,
    AUTH0_AUDIENCE,
    AUTH0_CALLBACK_URL,
    AUTH0_RETURN_TO_URL,
    COOKIE_DOMAIN,
    COOKIE_SECRET,
};
