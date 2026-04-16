import type { Context } from "hono";
import type { TwitchEventSub } from "../index.js";
import type { StatusCode } from "hono/utils/http-status";

export async function TwitchEventSubHonoAdapter(c: Context, subscriber: TwitchEventSub) {
    const response = await subscriber.handler(c.req.raw, new Response());
    c.status(response.status as StatusCode);
    for (const [key, value] of response.headers) {
        c.header(key, value);
    }
    return c.body(response.body || "");
}
