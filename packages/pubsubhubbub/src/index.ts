import * as crypto from "crypto";
import { Emitter } from "strict-event-emitter";
import type { IncomingHttpHeaders, IncomingMessage, ServerResponse } from "http";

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
    feed: [data: { topic: string; hub: string | null; callback: string; feed: Buffer; headers: IncomingHttpHeaders }];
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
                pass: options.password ?? "",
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

    async handleRequest(req: IncomingMessage, res: ServerResponse): Promise<ServerResponse> {
        if (req.method === "GET") {
            return this.onGetRequest(req, res);
        } else if (req.method === "POST") {
            return this.onPostRequest(req, res);
        } else {
            return this.sendError(req, res, 405, "Method Not Allowed");
        }
    }

    private async onGetRequest(req: IncomingMessage, res: ServerResponse): Promise<ServerResponse> {
        if (req.url === undefined) {
            return this.sendError(req, res, 400, "Bad Request");
        }
        const params = new URLSearchParams(req.url.split("?")[1]);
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

    private async onPostRequest(req: IncomingMessage, res: ServerResponse): Promise<ServerResponse> {
        const bodyChanks: Buffer[] = [];
        if (req.url === undefined) {
            return this.sendError(req, res, 400, "Bad Request");
        }
        if (!req.headers) {
            return this.sendError(req, res, 400, "Bad Request");
        }
        const params = new URLSearchParams(req.url.split("?")[1]);
        let topic = params.get("topic");
        let hub = params.get("hub");
        let bodyLen = 0;
        let tooLarge = false;
        let signatureParts, algo, signature, hmac;

        // Link ヘッダーから topic と hub を取得
        const link = req.headers["link"] ?? "";
        if (link && typeof link !== "string") {
            return this.sendError(req, res, 400, "Bad Request");
        }
        link.replace(/<([^>]+)>\s*(?:;\s*rel=['"]([^'"]+)['"])?/gi, function (o, url, rel) {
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

        if (this.secret && !req.headers["x-hub-signature"]) {
            return this.sendError(req, res, 403, "Forbidden");
        }

        if (this.secret) {
            signatureParts = req.headers["x-hub-signature"];
            if (typeof signatureParts !== "string") {
                return this.sendError(req, res, 400, "Bad Request");
            }
            signatureParts = signatureParts.split("=");
            algo = (signatureParts.shift() || "").toLowerCase();
            signature = (signatureParts.pop() || "").toLowerCase();

            try {
                hmac = crypto.createHmac(algo, crypto.createHmac("sha1", this.secret).update(topic).digest("hex"));
            } catch (error) {
                return this.sendError(req, res, 403, "Forbidden");
            }
        }

        // IncomingMessage からボディを読み取り
        await new Promise<void>((resolve, reject) => {
            req.on("data", (chunk: Buffer) => {
                bodyChanks.push(chunk);
                bodyLen += chunk.byteLength;

                if (this.secret) {
                    hmac!.update(chunk);
                }

                if (bodyLen > this.maxContentSize) {
                    tooLarge = true;
                    req.destroy(); // ストリームを停止
                    resolve();
                }
            });

            req.on("end", () => {
                resolve();
            });

            req.on("error", (err) => {
                reject(err);
            });
        });

        if (tooLarge) {
            return this.sendError(req, res, 413, "Request Entity Too Large");
        }

        // 検証失敗時は 202 Accepted を返す
        if (this.secret && hmac!.digest("hex").toLowerCase() != signature) {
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
            callback: "http://" + req.headers["host"] + req.url,
            feed: Buffer.concat(bodyChanks, bodyLen),
            headers: req.headers,
        });

        return response;
    }

    private sendError(req: IncomingMessage, res: ServerResponse, code: number, message: string): ServerResponse {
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
        res: ServerResponse,
        data?: {
            body?: string;
            init?: { status?: number; statusText?: string; headers?: Record<string, string> };
        }
    ): ServerResponse {
        // ステータスコードを設定
        if (data?.init?.status) {
            res.statusCode = data.init.status;
        }

        // ステータスメッセージを設定
        if (data?.init?.statusText) {
            res.statusMessage = data.init.statusText;
        }

        // ヘッダーを設定
        if (data?.init?.headers) {
            for (const [key, value] of Object.entries(data.init.headers)) {
                res.setHeader(key, value);
            }
        }

        // レスポンスボディを書き込んで終了
        if (data?.body !== undefined) {
            res.end(data.body);
        } else {
            res.end();
        }

        return res;
    }
}
