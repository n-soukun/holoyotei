import { Redis } from "ioredis";
import env from "../env.js";

/**
 * REDIS_URL で Redis に接続する。URL の解釈（ポートの省略・rediss の TLS・DB 番号・認証情報のデコード）は ioredis に任せる。
 * BullMQ のワーカーは maxRetriesPerRequest: null が必要。
 */
export function createConnection() {
    return new Redis(env.REDIS_URL!, { maxRetriesPerRequest: null });
}

export const connection = createConnection();
