import { z } from "zod";
import { sessionStorage } from "../modules/sessions.server";
import { getErrorResponse } from "../utils/errorResponses";
import { internalApi, toErrorResponse } from "../lib/internalApi.server";

import type { Route } from "./+types/api.users.@me.web-push-subscription";

const setSubscriptionRequestScheme = z.object({
    endpoint: z.string(),
    p256dh: z.string(),
    auth: z.string(),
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
                endpoint: form.get("endpoint"),
                p256dh: form.get("p256dh"),
                auth: form.get("auth"),
            });
            if (!result.success) {
                console.error(result.error);
                throw getErrorResponse(400);
            }

            const res = await internalApi.users[":userId"]["web-push-subscriptions"].$put({
                param: { userId },
                json: result.data,
            });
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
