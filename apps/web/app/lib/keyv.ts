import Keyv from "keyv";
import KeyvRedis from "@keyv/redis";
import { env } from "~/config/env";

export const cache = new Keyv(new KeyvRedis(env.REDIS_URL), {
    namespace: "cache",
});
