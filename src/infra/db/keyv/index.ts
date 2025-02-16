import Keyv from "keyv";
import KeyvRedis from "@keyv/redis";

function createKeyvInstance() {
    return new Keyv(
        new KeyvRedis({
            socket: {
                host: process.env.REDIS_HOST,
                port: 6379,
            },
        })
    );
}

export const keyv = createKeyvInstance();
