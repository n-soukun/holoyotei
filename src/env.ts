import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

const envSchema = z.object({
    NODE_ENV: z.enum(["development", "production", "test"]),
    DATABASE_URL: z.string().url(),
    REDIS_URL: z.string().url(),
    YOUTUBE_API_KEY: z.string().min(1),
    ADMIN_PASSWORD: z.string().min(1),
    API_TOKEN: z.string().min(1),
    API_PORT: z.coerce.number().int().min(0).max(65535),
    API_HOST: z.string().min(1),
    PUBSUBHUBBUB_SECRET: z.string().min(1),
    HOLOYOTEI_WEB_URL: z.string().url(),
    VAPID_PUBLIC_KEY: z.string().min(1),
    VAPID_PRIVATE_KEY: z.string().min(1),
    CF_SERVICE_TOKEN_CLIENT_ID: z.string().optional(),
    CF_SERVICE_TOKEN_CLIENT_SECRET: z.string().optional(),
});

const result = envSchema.safeParse(process.env);
if (!result.success) {
    console.error("❌ Invalid environment variables:", result.error.format());
    throw new Error("Invalid environment variables");
}

export const env = result.data;
