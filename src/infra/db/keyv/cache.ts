import Keyv from "keyv";
import KeyvRedis from "@keyv/redis";
import { env } from "@/env";

export class CacheStore {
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

const keyv = new Keyv(new KeyvRedis(env.REDIS_URL), {
    namespace: "cache",
});

export const cacheStore = new CacheStore(keyv);
