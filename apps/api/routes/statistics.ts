import { cacheStore } from "@/infra/db/keyv/cache";
import { getTotalLiveViewersService } from "@/infra/factories/services/program/getTotalLiveViewers";
import { Hono } from "hono";
import { describeRoute } from "hono-openapi";
import { resolver } from "hono-openapi/zod";
import { z } from "zod";

const statistics = new Hono();
statistics.get(
    "/total-live-viewers",
    describeRoute({
        description: "Get a list of programs",
        responses: {
            200: {
                description: "Success",
                content: {
                    "application/json": {
                        schema: resolver(
                            z.object({
                                viewers: z.number(),
                                timestamp: z.date(),
                            })
                        ),
                    },
                },
            },
        },
    }),
    async (c) => {
        const cacheKey = c.req.url;
        const cache = await cacheStore.get<string>(cacheKey);
        if (cache) {
            return c.json(JSON.parse(cache));
        }

        const total = await getTotalLiveViewersService();

        const responseData = {
            viewers: total,
            timestamp: new Date(),
        };

        cacheStore.set(cacheKey, JSON.stringify(responseData));

        return c.json(responseData);
    }
);

export default statistics;
