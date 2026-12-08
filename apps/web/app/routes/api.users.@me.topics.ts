import { z } from "zod";
import { data } from "react-router";
import { internalApiAs, toErrorResponse } from "../lib/internalApi.server";
import { requireAuth } from "../modules/accessToken.server";
import { getErrorResponse } from "../utils/errorResponses";

import type { Route } from "./+types/api.users.@me.topics";

const setSubscriptionRequestScheme = z.object({
    topicId: z.string(),
    mode: z.enum(["subscribe", "unsubscribe"]),
});

export type ActionData = { message: string; status: "success" | "error" };

export async function action({ request }: Route.ActionArgs) {
    const { accessToken, headers } = await requireAuth(request);

    switch (request.method) {
        case "POST": {
            const form = await request.formData();
            const result = setSubscriptionRequestScheme.safeParse({
                topicId: form.get("topicId"),
                mode: form.get("mode"),
            });
            if (!result.success) {
                console.error(result.error);
                throw getErrorResponse(400);
            }

            const topic = internalApiAs(accessToken).me.topics[":topicId"];
            const param = { topicId: result.data.topicId };
            const res = result.data.mode === "subscribe" ? await topic.$put({ param }) : await topic.$delete({ param });
            if (!res.ok) {
                throw toErrorResponse(res);
            }

            return data({ message: "OK", status: "success" } satisfies ActionData, { headers });
        }
        default:
            throw getErrorResponse(405);
    }
}
