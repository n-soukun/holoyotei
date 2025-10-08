import type { Request as ExpressRequest, Response as ExpressResponse } from "express";
import type { PubSubHubBub } from "../index.js";

export async function pubsubExpressAdapter(req: ExpressRequest, res: ExpressResponse, subscriber: PubSubHubBub) {
    const newRes = subscriber.handleRequest(req, res);
    return newRes as unknown as ExpressResponse;
}
