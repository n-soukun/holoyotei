import IORedis from "ioredis";

export function createConnection() {
    return new IORedis({
        host: process.env.REDIS_HOST,
        port: Number(process.env.REDIS_PORT),
        db: Number(process.env.REDIS_DBID),
        maxRetriesPerRequest: null,
    });
}

export const connection = createConnection();
