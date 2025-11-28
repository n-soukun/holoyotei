import { OpenAPIHono } from "@hono/zod-openapi";

import { programsRoute } from "./programs/index.js";
import { talentsRoute } from "./talents/index.js";

export const restV1Route = new OpenAPIHono();

restV1Route.route("/programs", programsRoute);
restV1Route.route("/talents", talentsRoute);
