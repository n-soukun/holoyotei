import { Context } from "hono";
import { PubSubHubBub } from "../subscriber";

export async function pubsubHonoAdapter(c: Context, subscriber: PubSubHubBub): Promise<Context> {
    c.res = await subscriber.handleRequest(c.req.raw, c.res);
    return c;
}
