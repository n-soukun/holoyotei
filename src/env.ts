import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
    server: {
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
    },

    /**
     * What object holds the environment variables at runtime. This is usually
     * `process.env` or `import.meta.env`.
     */
    runtimeEnv: process.env,

    /**
     * By default, this library will feed the environment variables directly to
     * the Zod validator.
     *
     * This means that if you have an empty string for a value that is supposed
     * to be a number (e.g. `PORT=` in a ".env" file), Zod will incorrectly flag
     * it as a type mismatch violation. Additionally, if you have an empty string
     * for a value that is supposed to be a string with a default value (e.g.
     * `DOMAIN=` in an ".env" file), the default value will never be applied.
     *
     * In order to solve these issues, we recommend that all new projects
     * explicitly specify this option as true.
     */
    emptyStringAsUndefined: true,
});
