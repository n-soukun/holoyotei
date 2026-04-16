import { ServerResponse } from "http";
import type { Request as ExpressRequest, Response as ExpressResponse } from "express";
import type { PubSubHubBub } from "../index.js";

export async function pubsubExpressAdapter(req: ExpressRequest, res: ExpressResponse, subscriber: PubSubHubBub) {
    const request = new Request(req.url, {
        method: req.method,
        headers: Array.isArray(req.headers)
            ? req.headers.reduce((acc, [key, value]) => ({ ...acc, [key]: value }), {})
            : req.headers,
        body: req.body,
    });
    const response = new Response(undefined, {
        status: res.statusCode,
        statusText: res.statusMessage,
        headers: res.getHeaders() as Record<string, string>,
    });
    const newResponse = await subscriber.handleRequest(request, response);

    const newExpressResponse = new ServerResponse(req);
    newExpressResponse.statusCode = newResponse.status;
    newExpressResponse.statusMessage = newResponse.statusText;
    for (const [key, value] of newResponse.headers) {
        newExpressResponse.setHeader(key, value);
    }
    if (newResponse.body) {
        const reader = newResponse.body.getReader();
        const chunks: Uint8Array[] = [];
        let done = false;
        while (!done) {
            const { value, done: readerDone } = await reader.read();
            if (value) {
                chunks.push(value);
            }
            done = readerDone;
        }
        const body = Buffer.concat(chunks);
        newExpressResponse.write(body);
    }
    newExpressResponse.end();
    return newExpressResponse as unknown as ExpressResponse;
}
