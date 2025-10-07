import { Redis } from "ioredis";
import env from "../env.js";

export function createConnection() {
    const url = new URL(env.REDIS_URL!);
    return new Redis({
        username: url.username,
        password: url.password,
        host: url.hostname,
        port: parseInt(url.port),
        db: parseInt(url.pathname.split("/")[1] ?? "0"),
        maxRetriesPerRequest: null,
    });
}

export const connection = createConnection();
