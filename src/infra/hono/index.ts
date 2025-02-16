import { Hono } from "hono";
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

// Load ENV
const adminPassword = process.env.ADMIN_PASSWORD;
if (!adminPassword) {
    throw new Error("ADMIN_PASSWORD is not set");
}
const apiToken = process.env.API_TOKEN;
if (!apiToken) {
    throw new Error("API_TOKEN is not set");
}

const app = new Hono();
app.use(
    cors({
        origin: ["https://www.holoyotei.net"],
    })
);
app.use(logger());

// Healthcheck
app.get("/", (c) =>
    c.json({
        status: "ok",
        message: "holoyotei-api is running",
    })
);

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

export default app;
