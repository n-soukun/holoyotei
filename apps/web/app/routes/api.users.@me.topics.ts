import { z } from "zod";
import { internalApi, toErrorResponse } from "../lib/internalApi.server";
import { sessionStorage } from "../modules/sessions.server";
import { getErrorResponse } from "../utils/errorResponses";

import type { Route } from "./+types/api.users.@me.topics";

const setSubscriptionRequestScheme = z.object({
    topicId: z.string(),
    mode: z.enum(["subscribe", "unsubscribe"]),
});

export type ActionData = { message: string; status: "success" | "error" };

export async function action({ request }: Route.ActionArgs) {
    const cookie = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookie);

    if (!session.has("user")) {
        throw getErrorResponse(401);
    }

    const userId = session.get("user")!.id;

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

            const topic = internalApi.users[":userId"].topics[":topicId"];
            const param = { userId, topicId: result.data.topicId };
            const res = result.data.mode === "subscribe" ? await topic.$put({ param }) : await topic.$delete({ param });
            if (!res.ok) {
                throw toErrorResponse(res);
            }

            return {
                message: "OK",
                status: "success",
            } satisfies ActionData;
        }
        default:
            throw getErrorResponse(405);
    }
}
