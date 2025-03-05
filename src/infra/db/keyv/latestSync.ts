import Keyv from "keyv";
import KeyvRedis from "@keyv/redis";
import { env } from "@/env";

const keyv = new Keyv(new KeyvRedis(env.REDIS_URL), {
    namespace: "d1-sync",
});

export function latestSyncD1Date() {
    return keyv.get("latestSyncD1Date");
}

export function setLatestSyncD1Date(date: Date = new Date()) {
    return keyv.set("latestSyncD1Date", date);
}
