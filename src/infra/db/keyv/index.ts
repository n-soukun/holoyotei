import Keyv from "keyv";
import KeyvRedis from "@keyv/redis";
import { env } from "@/env";

function createKeyvInstance() {
    return new Keyv(new KeyvRedis(env.REDIS_URL));
}

export const keyv = createKeyvInstance();
