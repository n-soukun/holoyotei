import Keyv, { StoredDataNoRaw } from "keyv";
import KeyvRedis from "@keyv/redis";

class CacheStore {
    constructor(private readonly keyv: Keyv) {}
    async get<T>(key: string): Promise<T | undefined> {
        const cacheData = await this.keyv.get<T>(key);
        return cacheData;
    }

    async set<T>(key: string, value: T, ttl: number = 1000 * 60): Promise<void> {
        await this.keyv.set(key, value, ttl);
    }

    async delete(key: string): Promise<void> {
        await this.keyv.delete(key);
    }
}

const keyv = new Keyv(
    new KeyvRedis({
        socket: {
            host: process.env.REDIS_HOST,
            port: 6379,
        },
    }),
    {
        namespace: "cache",
    }
);

export const cacheStore = new CacheStore(keyv);
