import express from "express";
import { createRequestHandler } from "@remix-run/express";
import * as build from "./build/server/index";

const app = express();

app.use(express.static("public"));

app.all(
    "*",
    createRequestHandler({
        build,
        mode: process.env.NODE_ENV,
    })
);

const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log(`✅ Remix app running on http://localhost:${port}`);
});
