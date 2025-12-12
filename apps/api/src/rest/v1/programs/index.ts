import { OpenAPIHono } from "@hono/zod-openapi";
import { getLiveProgramsHandler, getLiveProgramsRoute } from "./getLive.js";
import { getScheduledProgramsHandler, getScheduledProgramsRoute } from "./getScheduled.js";
import { getArchivesProgramsHandler, getArchivesProgramsRoute } from "./getArchives.js";
import { getRecommendedProgramsHandler, getRecommendedProgramsRoute } from "./getRecommended.js";
import { getProgramHandler, getProgramRoute } from "./getProgram.js";

export const programsRoute = new OpenAPIHono();

programsRoute.openapi(getLiveProgramsRoute, getLiveProgramsHandler);
programsRoute.openapi(getScheduledProgramsRoute, getScheduledProgramsHandler);
programsRoute.openapi(getArchivesProgramsRoute, getArchivesProgramsHandler);
programsRoute.openapi(getRecommendedProgramsRoute, getRecommendedProgramsHandler);
programsRoute.openapi(getProgramRoute, getProgramHandler);
