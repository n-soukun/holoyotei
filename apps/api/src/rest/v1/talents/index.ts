import { OpenAPIHono } from "@hono/zod-openapi";

import { getTalentHandler, getTalentRoute } from "./getTalent.js";
import { getTalentListHandler, getTalentListRoute } from "./getTalentList.js";

export const talentsRoute = new OpenAPIHono();

talentsRoute.openapi(getTalentRoute, getTalentHandler);
talentsRoute.openapi(getTalentListRoute, getTalentListHandler);
