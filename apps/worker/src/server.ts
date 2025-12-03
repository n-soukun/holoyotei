import express, { NextFunction, Request, Response } from "express";
import basicAuth from "express-basic-auth";
import { createBullBoard } from "@bull-board/api";
import { BullMQAdapter } from "@bull-board/api/bullMQAdapter";
import { ExpressAdapter } from "@bull-board/express";
import { Logger, ILogObj } from "tslog";
import helmet from "helmet";
import env from "./env.js";
import { queues } from "./queues/index.js";
import { pubsubExpressAdapter } from "@holoyotei/pubsubhubbub/express";
import { Server } from "http";
import { pubsubhubbub } from "./lib/pubsubhubbub.js";
import { twitchEventSub } from "./lib/twitch.js";
import { twicasWebHookReceiver } from "./lib/twicas.js";

const log: Logger<ILogObj> = new Logger({
    name: "express",
});

export const accessLogger = (req: Request, res: Response, next: NextFunction) => {
    const start = Date.now();

    // レスポンスが終わったタイミングでログを出力
    res.on("finish", () => {
        const duration = Date.now() - start;
        log.info(`${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
    });

    next();
};

const serverAdapter = new ExpressAdapter();
serverAdapter.setBasePath("/admin/queues");

const queueAdapters = queues.map((queue) => new BullMQAdapter(queue));

createBullBoard({
    queues: queueAdapters,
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

const app = express();

app.use(helmet());

app.use(accessLogger);
app.use(
    "/admin",
    basicAuth({
        users: { "admin-holoyotei": env.ADMIN_PASSWORD || "password" },
        challenge: true,
    })
);
app.use("/admin/queues", serverAdapter.getRouter());

app.route("/callback/pubsubhubbub").all(async (req, res) => {
    if (!pubsubhubbub) {
        res.status(404).send("Not Found");
        return;
    }
    res = await pubsubExpressAdapter(req, res, pubsubhubbub);
    return res;
});

app.use(
    "/callback/eventsub",
    express.raw({
        type: "application/json",
    })
);
app.route("/callback/eventsub").all(async (req, res) => {
    twitchEventSub.handler(req, res).catch((error) => {
        log.error("Error handling EventSub callback:", error);
        res.status(400).send(`Error handling EventSub callback: ${error}`);
    });
});

app.route("/callback/twitcasting").post(async (req, res) => {
    try {
        twicasWebHookReceiver.handleRequest(req, res);
    } catch (error) {
        log.error("Error handling TwitCasting WebHook callback:", error);
        res.status(400).send(`Error handling TwitCasting WebHook callback: ${error}`);
    }
});

app.use("/", express.static("public"));

// other configurations of your server

const port = env.API_PORT;
let server: Server | null = null;
export function startServer() {
    server = app.listen(port, () => {
        log.info(`HTTP Server Running on ${port}...`);
        log.info(`For the UI, open http://localhost:${port}/admin/queues`);
    });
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
