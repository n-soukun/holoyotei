import "dotenv/config";
import { createRequestHandler } from "@react-router/express";
import express from "express";

// notice that the result of `remix vite:build` is "just a module"
import * as build from "./build/server/index.js";

const app = express();
app.use(express.static("build/client"));

// and your app is "just a request handler"
app.all("*", createRequestHandler({ build }));

const port = process.env.SERVER_PORT || 8787;
const host = process.env.SERVER_HOST || "http://localhost";

app.listen(port, () => {
    console.log("App listening on " + host + ":" + port);
});
