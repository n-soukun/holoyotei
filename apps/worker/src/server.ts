import { serve, ServerType } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import { Hono } from "hono";
import { basicAuth } from "hono/basic-auth";
import { Logger, ILogObj } from "tslog";
import { createBullBoard } from "@bull-board/api";
import { BullMQAdapter } from "@bull-board/api/bullMQAdapter";
import { HonoAdapter } from "@bull-board/hono";
import { pubsubHonoAdapter } from "@holoyotei/pubsubhubbub/hono";
import { TwitchEventSubHonoAdapter } from "@holoyotei/twitch/hono";
import { twitchEventSub } from "./lib/twitch.js";
import { twicasWebHookReceiver } from "./lib/twicas.js";

import env from "./env.js";
import { queues } from "./queues/index.js";
import { pubsubhubbub } from "./lib/pubsubhubbub.js";
import { internalApi } from "./internal/index.js";

const log: Logger<ILogObj> = new Logger({
    name: "hono",
});

export const app = new Hono();

app.use(
    "/admin/*",
    basicAuth({
        username: "admin-holoyotei",
        password: env.ADMIN_PASSWORD,
    })
);

// アクセスログ
app.use(async (c, next) => {
    const start = Date.now();
    await next();
    const res = c.res;
    const duration = Date.now() - start;
    log.info(`${c.req.method} ${c.req.url} ${res.status} - ${duration}ms`);
});

// Bull Boardのセットアップ
const bullBoardBasePath = "/admin/queues";
const serverAdapter = new HonoAdapter(serveStatic);
serverAdapter.setBasePath(bullBoardBasePath);
createBullBoard({
    queues: queues.map((queue) => new BullMQAdapter(queue)),
    serverAdapter: serverAdapter,
    options: {
        uiConfig: {
            boardTitle: "holoyotei Queues",
            boardLogo: {
                path: "/logo.png",
                width: 24,
                height: 24,
            },
            favIcon: {
                default: "/favicon.ico",
                alternative: "/favicon.ico",
            },
        },
    },
});
app.route(bullBoardBasePath, serverAdapter.registerPlugin());

// PubSubHubbubのコールバックエンドポイント
app.all("/callback/pubsubhubbub", async (c) => {
    if (!pubsubhubbub) return c.notFound();
    return await pubsubHonoAdapter(c, pubsubhubbub);
});

// Twitch EventSubのコールバックエンドポイント
app.all("/callback/eventsub", async (c) => {
    return await TwitchEventSubHonoAdapter(c, twitchEventSub);
});

// TwitCasting WebHookのコールバックエンドポイント
// 署名の検証・不正な本文（400）・応答（204）は twicas-api が行う
app.post("/callback/twitcasting", twicasWebHookReceiver.handleRequest);

// 内部API（apps/web などから呼ばれる。外部に公開しないこと）
app.route("/internal/v1", internalApi);

// publicディレクトリの静的ファイルを提供
app.use("/*", serveStatic({ root: "./public" }));

const port = env.API_PORT;
let server: ServerType | null = null;
export function startServer() {
    server = serve(
        {
            fetch: app.fetch,
            port,
        },
        ({ address, port }) => {
            log.info(`HTTP Server is running on port ${port}`);
            log.info(`For the UI, open http://localhost:${port}/admin/queues`);
        }
    );
}

export function stopServer() {
    if (server) {
        server.close(() => {
            log.info("HTTP Server closed");
        });
    } else {
        log.warn("HTTP Server is not running");
    }
}
