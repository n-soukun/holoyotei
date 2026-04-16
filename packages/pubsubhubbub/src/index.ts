import * as crypto from "crypto";
import { Emitter } from "strict-event-emitter";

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
            throw err;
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

    private async onPostRequest(req: Request, res: Response): Promise<Response> {
        const bodyChanks: Buffer[] = [];
        if (req.url === undefined || !req.headers) {
            return this.sendError(req, res, 400, "Bad Request");
        }
        const params = new URLSearchParams(req.url.split("?")[1]);
        let topic = params.get("topic");
        let hub = params.get("hub");
        let bodyLen = 0;
        let tooLarge = false;
        let signatureParts, algo, signature, hmac;

        // Link ヘッダーから topic と hub を取得
        const link = req.headers.get("link") ?? "";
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

        if (this.secret && !req.headers.get("x-hub-signature")) {
            return this.sendError(req, res, 403, "Forbidden");
        }

        if (this.secret) {
            signatureParts = req.headers.get("x-hub-signature");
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

        // Web 標準 Request からボディを読み取り
        let bodyBuffer: Buffer;
        try {
            bodyBuffer = Buffer.from(await req.arrayBuffer());
        } catch {
            return this.sendError(req, res, 400, "Bad Request");
        }

        bodyLen = bodyBuffer.byteLength;
        if (bodyLen > this.maxContentSize) {
            tooLarge = true;
        } else {
            bodyChanks.push(bodyBuffer);
            if (this.secret) {
                hmac!.update(bodyBuffer);
            }
        }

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
            body: null,
            init: {
                status: 204,
                statusText: "No Content",
            },
        });

        this.emit("feed", {
            topic,
            hub,
            callback: req.url,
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
            body?: string | ReadableStream | null;
            init?: ResponseInit;
        }
    ): Response {
        // ステータスコードを設定
        let statusCode = res.status;
        if (data?.init?.status) {
            statusCode = data.init.status;
        }

        // ステータスメッセージを設定
        let statusText = res.statusText;
        if (data?.init?.statusText) {
            statusText = data.init.statusText;
        }

        // ヘッダーを設定
        let headers = res.headers;
        if (data?.init?.headers) {
            for (const [key, value] of Object.entries(data.init.headers)) {
                headers.set(key, value);
            }
        }

        // レスポンスボディを書き込んで終了
        let body: string | ReadableStream | null = res.body;
        if (data?.body !== undefined) {
            body = data.body;
        }

        // 204/205/304 は RFC 上レスポンスボディを持てない
        if (statusCode === 204 || statusCode === 205 || statusCode === 304) {
            body = null;
        }

        return new Response(body, {
            status: statusCode,
            statusText: statusText,
            headers: headers,
        });
    }
}
