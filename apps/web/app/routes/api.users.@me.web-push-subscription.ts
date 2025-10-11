import { z } from "zod";
import { sessionStorage } from "../modules/sessions.server";
import { getErrorResponse } from "../utils/errorResponses";
import { prisma } from "../lib/prisma";

import type { Route } from "./+types/api.users.@me.web-push-subscription";

const setSubscriptionRequestScheme = z.object({
    endpoint: z.string(),
    p256dh: z.string(),
    auth: z.string(),
});

export type ActionData = { message: string; status: "success" | "error" };

export async function action({ request }: Route.ActionArgs) {
    // セッション情報を取得
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));

    if (!session.has("user")) {
        return getErrorResponse(401);
    }

    const user = session.get("user")!;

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
                return getErrorResponse(400);
            }

            await prisma.webPushSubscription.upsert({
                where: { endpoint: result.data.endpoint },
                create: {
                    ...result.data,
                    userId: user.id,
                },
                update: {
                    ...result.data,
                    userId: user.id,
                },
            });

            return Response.json(
                {
                    message: "OK",
                    status: "success",
                },
                {
                    status: 200,
                }
            );
        }
        default:
            return getErrorResponse(405);
    }
}
