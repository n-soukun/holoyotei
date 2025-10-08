import Keyv from "keyv";
import KeyvRedis from "@keyv/redis";
import env from "../env.js";

export const keyv = new Keyv(new KeyvRedis(env.REDIS_URL));
