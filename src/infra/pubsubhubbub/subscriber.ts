import * as crypto from "crypto";
import EventEmitter from "events";
import { Emitter } from "strict-event-emitter";
import { pubsubLog } from "./log";
import { env } from "@/env";

type TypedArray =
    | Int8Array
    | Uint8Array
    | Uint8ClampedArray
    | Int16Array
    | Uint16Array
    | Int32Array
    | Uint32Array
    | Float64Array
    | Float32Array
    | Float64Array
    | BigInt64Array
    | BigUint64Array;

type ResponseBody =
    | Blob
    | ArrayBuffer
    | TypedArray
    | DataView
    | FormData
    | ReadableStream
    | URLSearchParams
    | string
    | null;

export interface PubSubHubBubOptions {
    callbackUrl: string;
    secret?: string;
    maxContentSize?: number;
    username?: string;
    password?: string;
}

type SubscriptionMode = "subscribe" | "unsubscribe";

type PubSubHubBubEvents = {
    denied: [data: { topic: string; hub: string | null }];
    subscribe: [data: { lease: number; topic: string; hub: string | null }];
    unsubscribe: [data: { lease: number; topic: string; hub: string | null }];
    feed: [data: { topic: string; hub: string | null; callback: string; feed: Buffer; headers: Headers }];
};

export class PubSubHubBub extends Emitter<PubSubHubBubEvents> {
    private secret: string | false;
    public callbackUrl: string;
    public maxContentSize: number;
    public auth?: {
        user: string;
        pass?: string;
        sendImmediately: boolean;
    };

    constructor(options: PubSubHubBubOptions) {
        super();
        this.secret = options.secret || false;
        this.callbackUrl = options.callbackUrl;
        this.maxContentSize = options.maxContentSize || 3 * 1024 * 1024;

        if (options.username) {
            this.auth = {
                user: options.username,
                pass: options.password,
                sendImmediately: false,
            };
        }
    }

    async subscribe(topic: string, hub: string, callbackUrl?: string): Promise<string> {
        return this.setSubscription("subscribe", topic, hub, callbackUrl);
    }

    async unsubscribe(topic: string, hub: string, callbackUrl?: string): Promise<string> {
        return this.setSubscription("unsubscribe", topic, hub, callbackUrl);
    }

    async setSubscription(mode: SubscriptionMode, topic: string, hub: string, callbackUrl?: string): Promise<string> {
        if (!callbackUrl) {
            const url = new URL(this.callbackUrl);
            url.searchParams.append("topic", topic);
            url.searchParams.append("hub", hub);
            callbackUrl = url.toString();
        }

        const form = new URLSearchParams([
            ["hub.mode", mode],
            ["hub.topic", topic],
            ["hub.callback", callbackUrl],
            ["hub.verify", "async"],
        ]);

        if (this.secret) {
            const secret = crypto.createHmac("sha1", this.secret).update(topic).digest("hex");
            form.append("hub.secret", secret);
        }

        const headers = new Headers();
        headers.set("Content-Type", "application/x-www-form-urlencoded");
        headers.set("Content-Length", form.toString().length.toString());

        if (this.auth) {
            headers.set(
                "Authorization",
                `Basic ${Buffer.from(`${this.auth.user}:${this.auth.pass}`).toString("base64")}`
            );
        }

        const response = await fetch(hub, {
            method: "POST",
            body: form,
            headers: headers,
        });

        if (response.status !== 202 && response.status !== 204) {
            const err = new Error("Invalid response status" + response.status) as Error & { responseBody?: string };
            err.responseBody = response.body?.toString() || "";
        }

        return topic;
    }

    async handleRequest(req: Request, res: Response): Promise<Response> {
        if (req.method === "GET") {
            return this.onGetRequest(req, res);
        } else if (req.method === "POST") {
            return this.onPostRequest(req, res);
        } else {
            return this.sendError(req, res, 405, "Method Not Allowed");
        }
    }

    private async onGetRequest(req: Request, res: Response): Promise<Response> {
        const params = new URL(req.url).searchParams;
        const mode = params.get("hub.mode");
        const topic = params.get("hub.topic");
        const hub = params.get("hub.hub");
        const challenge = params.get("hub.challenge");
        const lease = params.get("hub.lease_seconds");

        if (!mode || !topic) {
            return this.sendError(req, res, 400, "Bad Request");
        }

        if (mode === "denied") {
            this.emit("denied", { topic, hub });
            return this.overrideResponse(res, {
                body: challenge || "ok",
                init: {
                    status: 200,
                    statusText: "OK",
                    headers: {
                        "Content-Type": "text/plain",
                    },
                },
            });
        } else if (mode === "subscribe" || mode === "unsubscribe") {
            const data = {
                lease: Number(lease || 0) + Math.round(Date.now() / 1000),
                topic,
                hub,
            };
            this.emit(mode, data);
            return this.overrideResponse(res, {
                body: challenge || "ok",
                init: {
                    status: 200,
                    statusText: "OK",
                    headers: {
                        "Content-Type": "text/plain",
                    },
                },
            });
        } else {
            return this.sendError(req, res, 403, "Forbidden");
        }
    }

    private async onPostRequest(req: Request, res: Response): Promise<Response> {
        const bodyChanks = [];
        const params = new URL(req.url).searchParams;
        let topic = params.get("topic");
        let hub = params.get("hub");
        let bodyLen = 0;
        let tooLarge = false;
        let signatureParts, algo, signature, hmac;

        (req.headers.get("link") || "").replace(/<([^>]+)>\s*(?:;\s*rel=['"]([^'"]+)['"])?/gi, function (o, url, rel) {
            switch ((rel || "").toLowerCase()) {
                case "self":
                    topic = url;
                    break;
                case "hub":
                    hub = url;
                    break;
            }
            return "";
        });

        if (!topic) {
            return this.sendError(req, res, 400, "Bad Request");
        }

        if (this.secret && !req.headers.get("x-hub-signature")) {
            return this.sendError(req, res, 403, "Forbidden");
        }

        if (this.secret) {
            signatureParts = req.headers.get("x-hub-signature")!.split("=");
            algo = (signatureParts.shift() || "").toLowerCase();
            signature = (signatureParts.pop() || "").toLowerCase();

            try {
                hmac = crypto.createHmac(algo, crypto.createHmac("sha1", this.secret).update(topic).digest("hex"));
            } catch (error) {
                return this.sendError(req, res, 403, "Forbidden");
            }
        }

        const reader = req.body!.getReader();
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            bodyChanks.push(value);
            bodyLen += value.byteLength;

            if (bodyLen > this.maxContentSize) {
                tooLarge = true;
                break;
            }
        }

        if (tooLarge) {
            return this.sendError(req, res, 413, "Request Entity Too Large");
        }

        // 検証失敗時は 202 Accepted を返す
        if (this.secret && hmac!.digest("hex").toLowerCase() != signature) {
            pubsubLog.warn("Invalid signature", {
                topic,
                hub,
                secret_info:
                    env.NODE_ENV === "production"
                        ? "hidden"
                        : {
                              algo: algo,
                              signature: signature,
                              hmac: hmac!.digest("hex").toLowerCase(),
                              hmacObject: hmac,
                          },
            });
            return this.overrideResponse(res, {
                body: "",
                init: {
                    status: 202,
                    statusText: "Accepted",
                    headers: {
                        "Content-Type": "text/plain",
                    },
                },
            });
        }

        const response = this.overrideResponse(res, {
            body: "",
            init: {
                status: 204,
                statusText: "No Content",
                headers: {
                    "Content-Type": "text/plain",
                },
            },
        });

        this.emit("feed", {
            topic,
            hub,
            callback: "http://" + req.headers.get("host") + req.url,
            feed: Buffer.concat(bodyChanks, bodyLen),
            headers: req.headers,
        });

        return response;
    }

    private sendError(req: Request, res: Response, code: number, message: string): Response {
        const content =
            "<!DOCTYPE html>\n" +
            "<html>\n" +
            "    <head>\n" +
            '        <meta charset="utf-8"/>\n' +
            "        <title>" +
            code +
            " " +
            message +
            "</title>\n" +
            "    </head>\n" +
            "    <body>\n" +
            "        <h1>" +
            code +
            " " +
            message +
            "</h1>\n" +
            "    </body>\n" +
            "</html>";

        return this.overrideResponse(res, {
            body: content,
            init: {
                status: code,
                statusText: message,
                headers: {
                    "Content-Type": "text/html",
                },
            },
        });
    }

    private overrideResponse(
        res: Response,
        data?: {
            body?: ResponseBody;
            init?: { status?: number; statusText?: string; headers?: Headers | Record<string, string> };
        }
    ): Response {
        let headers;
        if (data?.init?.headers) {
            if (data.init.headers instanceof Headers) {
                headers = data.init.headers;
            } else {
                // 既存のヘッダーに上書きする
                for (const [key, value] of Object.entries(data.init.headers)) {
                    res.headers.set(key, value);
                }
                headers = new Headers(res.headers);
            }
        } else {
            headers = new Headers(res.headers);
        }

        return new Response(data?.body !== undefined ? data?.body : res.body, {
            status: data?.init?.status ?? res.status,
            statusText: data?.init?.statusText ?? res.statusText,
            headers,
        });
    }
}
