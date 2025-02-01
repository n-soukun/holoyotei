import IORedis from "ioredis";

export function createConnection() {
    return new IORedis({ host: "redis", port: 6379, maxRetriesPerRequest: null });
}

export const connection = createConnection();
