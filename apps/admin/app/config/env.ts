import z from "zod";

function v<T extends z.ZodTypeAny>(
  key: string,
  scheme: T
): z.infer<typeof scheme> {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing env var: ${key}`);
  }
  return scheme.parse(value);
}

export const env = {
  NODE_ENV: v("NODE_ENV", z.enum(["development", "production", "test"])),
  // セッションの Cookie の署名に使う。推測されない長い値にすること
  COOKIE_SECRET: v("COOKIE_SECRET", z.string().min(16, "COOKIE_SECRET must be at least 16 characters")),
  // 本番で Cookie を送るドメイン（任意）
  COOKIE_DOMAIN: process.env.COOKIE_DOMAIN || undefined,
  // worker の内部API（INTERNAL_API_TOKEN は worker と同じ値）
  INTERNAL_API_URL: v("INTERNAL_API_URL", z.url()),
  INTERNAL_API_TOKEN: v("INTERNAL_API_TOKEN", z.string()),
  AUTH0_CALLBACK_URL: v("AUTH0_CALLBACK_URL", z.url()),
  AUTH0_CLIENT_ID: v("AUTH0_CLIENT_ID", z.string()),
  AUTH0_CLIENT_SECRET: v("AUTH0_CLIENT_SECRET", z.string()),
  AUTH0_DOMAIN: v("AUTH0_DOMAIN", z.string()),
  // Auth0 に登録した内部APIの Identifier（worker の AUTH0_AUDIENCE と同じ値）
  AUTH0_AUDIENCE: v("AUTH0_AUDIENCE", z.string()),
  AUTH0_RETURN_TO_URL: v("AUTH0_RETURN_TO_URL", z.string()),
};
