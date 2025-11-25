import "dotenv/config";
import { createRequestHandler } from "@react-router/express";
import express from "express";

import * as build from "./build/server/index.js";

const app = express();

app.use(express.static("build/client"));

app.all(
  "*",
  createRequestHandler({
    build,
  })
);

const port = process.env.SERVER_PORT || 8788;
const host = process.env.SERVER_HOST || "http://localhost";

app.listen(port, () => {
  console.log("App listening on " + host + ":" + port);
});
