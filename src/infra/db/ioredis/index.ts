import IORedis from "ioredis";

export function createConnection() {
    return new IORedis({ host: process.env.REDIS_HOST, port: 6379, maxRetriesPerRequest: null });
}

export const connection = createConnection();
