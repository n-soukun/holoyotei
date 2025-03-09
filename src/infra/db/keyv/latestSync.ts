import Keyv from "keyv";
import KeyvRedis from "@keyv/redis";
import { env } from "@/env";

const keyv = new Keyv(new KeyvRedis(env.REDIS_URL), {
    namespace: "d1-sync",
});

export async function latestSyncD1Date() {
    const data = await keyv.get("latestSyncD1Date");
    if (!data) return null;
    return new Date(data);
}

export function setLatestSyncD1Date(date: Date = new Date()) {
    return keyv.set("latestSyncD1Date", date);
}
