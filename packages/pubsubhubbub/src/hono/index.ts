import type { Context } from "hono";
import type { PubSubHubBub } from "../index.js";
import type { StatusCode } from "hono/utils/http-status";

export async function pubsubHonoAdapter(c: Context, subscriber: PubSubHubBub) {
    const response = await subscriber.handleRequest(c.req.raw, new Response());
    c.status(response.status as StatusCode);
    for (const [key, value] of response.headers) {
        c.header(key, value);
    }
    return c.body(response.body || "");
}
