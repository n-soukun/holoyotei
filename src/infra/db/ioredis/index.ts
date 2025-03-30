import { env } from "@/env";
const IORedis = require("ioredis");

export function createConnection() {
    const url = new URL(env.REDIS_URL);
    return new IORedis({
        username: url.username,
        password: url.password,
        host: url.hostname,
        port: parseInt(url.port),
        db: parseInt(url.pathname.split("/")[1]),
        maxRetriesPerRequest: null,
    });
}

export const connection = createConnection();
