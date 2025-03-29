import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { cors } from "hono/cors";
import { basicAuth } from "hono/basic-auth";
import { bearerAuth } from "hono/bearer-auth";
import { showRoutes } from "hono/dev";
import { logger } from "hono/logger";
import { openAPISpecs } from "hono-openapi";
import { apiReference } from "@scalar/hono-api-reference";

import * as bullBoard from "./bullBoard";
import programsRoute from "./routes/programs";
import talentsRoute from "./routes/talents";
import statisticsRoute from "./routes/statistics";
import { env } from "@/env";
import { pubsubHonoAdapter } from "../pubsubhubbub/adapters/hono";
import { pubsubhubbub } from "../pubsubhubbub";
import { log } from "@/log";
import { customLogger, honoLog } from "./log";

// Load ENV
const adminPassword = env.ADMIN_PASSWORD;
if (!adminPassword) {
    throw new Error("ADMIN_PASSWORD is not set");
}
const apiToken = env.API_TOKEN;
if (!apiToken) {
    throw new Error("API_TOKEN is not set");
}

const app = new Hono();
app.use(
    cors({
        origin: ["https://www.holoyotei.net"],
    })
);
app.use(logger(customLogger));

// Healthcheck
app.get("/", (c) =>
    c.json({
        status: "ok",
        message: "holoyotei-api is running",
    })
);

////////// PpubSubHubBub //////////

if (pubsubhubbub) {
    app.all("/callback/pubsubhubbub", async (c) => {
        if (!pubsubhubbub) {
            return c.json({ status: "error", message: "Internal Server Error" }, 500);
        }
        c = await pubsubHonoAdapter(c, pubsubhubbub);
        return c.res;
    });
    log.info("PubSubHubBub is enabled");
} else {
    log.warn("PubSubHubBub is disabled (This is local environment)");
}

////////// API //////////

app.use("/api/*", bearerAuth({ token: apiToken }));

app.route("/api/programs", programsRoute);
app.route("/api/talents", talentsRoute);
app.route("/api/statistics", statisticsRoute);

////////// ADMIN //////////

app.use(
    "/admin/*",
    basicAuth({
        username: "admin-holoyotei",
        password: adminPassword,
    })
);

// OpenAPI
app.get(
    "/admin/openapi",
    openAPISpecs(app, {
        documentation: {
            info: {
                title: "Hono",
                version: "1.0.0",
                description: "API for greeting users",
            },
            servers: [
                {
                    url: "http://localhost:3000",
                    description: "Local server",
                },
                {
                    url: "https://api.holoyotei.net",
                    description: "Production server",
                },
            ],
        },
    })
);

// API Reference
app.get(
    "/admin/docs",
    apiReference({
        theme: "saturn",
        spec: {
            url: "/admin/openapi",
        },
    })
);

// BullBoard
app.route(bullBoard.basePath, bullBoard.serverAdapter.registerPlugin());

if (process.env.NODE_ENV === "development") {
    showRoutes(app);
}

export function startHono(port: number) {
    serve({
        fetch: app.fetch,
        port,
    });
}
