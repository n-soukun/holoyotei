import { OpenAPIHono } from "@hono/zod-openapi";

import { getTalentHandler, getTalentRoute } from "./getTalent.js";

export const talentsRoute = new OpenAPIHono();

talentsRoute.openapi(getTalentRoute, getTalentHandler);
