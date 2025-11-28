import "dotenv/config";
import { serve } from "@hono/node-server";
import { swaggerUI } from "@hono/swagger-ui";
import { OpenAPIHono } from "@hono/zod-openapi";
import { cors } from "hono/cors";
import { restV1Route } from "./rest/v1/index.js";

const app = new OpenAPIHono();

app.use("*", cors());

app.get("/health", (c) => {
    return c.text("holoyotei API is running!");
});

app.route("/rest/v1", restV1Route)
    .doc("/rest/v1/specification", {
        openapi: "3.0.0",
        info: {
            title: "holoyotei API",
            version: "1.0.0",
        },
    })
    .get(
        "/rest/v1/doc",
        swaggerUI({
            url: "/rest/v1/specification",
        })
    );

serve(
    {
        fetch: app.fetch,
        port: process.env.PORT ? parseInt(process.env.PORT, 10) : 3000,
    },
    (info) => {
        console.log(`Server is running on http://localhost:${info.port}`);
    }
);
