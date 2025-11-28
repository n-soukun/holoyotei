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
  DATABASE_URL: v("DATABASE_URL", z.url()),
  AUTH0_CALLBACK_URL: v("AUTH0_CALLBACK_URL", z.url()),
  AUTH0_CLIENT_ID: v("AUTH0_CLIENT_ID", z.string()),
  AUTH0_CLIENT_SECRET: v("AUTH0_CLIENT_SECRET", z.string()),
  AUTH0_DOMAIN: v("AUTH0_DOMAIN", z.string()),
  AUTH0_RETURN_TO_URL: v("AUTH0_RETURN_TO_URL", z.string()),
  YOUTUBE_API_KEY: v("YOUTUBE_API_KEY", z.string()),
  TWICAS_CLIENT_ID: v("TWICAS_CLIENT_ID", z.string()),
  TWICAS_CLIENT_SECRET: v("TWICAS_CLIENT_SECRET", z.string()),
};
