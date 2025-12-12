import { createRoute, type RouteHandler } from "@hono/zod-openapi";
import { errorSchema } from "../models/error.js";
import { prisma } from "../../../lib/prisma.js";
import { getTalentsListParamsSchema, talentSelectQuery, talentsListSchema } from "../models/talent.js";

export const getTalentListRoute = createRoute({
	path: "/",
	method: "get",
	description: "Get talents list",
	tags: ["Talents"],
	request: {
		query: getTalentsListParamsSchema,
	},
	responses: {
		200: {
			description: "A list of talents",
			content: {
				"application/json": {
					schema: talentsListSchema,
				},
			},
		},
		500: {
			description: "Internal Server Error",
			content: {
				"application/json": {
					schema: errorSchema,
				},
			},
		},
	},
});

export const getTalentListHandler: RouteHandler<typeof getTalentListRoute, {}> = async (c) => {
	try {
		const offset = c.req.query("offset") ? parseInt(c.req.query("offset") as string, 10) : 0;
		const limit = c.req.query("limit") ? parseInt(c.req.query("limit") as string, 10) : 50;

		const dbTalents = await prisma.talent.findMany({
			orderBy: {
				id: "asc",
			},
			take: limit,
			skip: offset,
			select: talentSelectQuery,
		});

		const total = await prisma.talent.count();

		return c.json({ talents: dbTalents, total }, 200);
	} catch (error) {
		console.error("Error fetching talents:", error);
		return c.json({ message: "Internal Server Error" }, 500);
	}
};
