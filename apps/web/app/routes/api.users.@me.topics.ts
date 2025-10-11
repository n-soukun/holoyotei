import { z } from "zod";
import { prisma } from "../lib/prisma";
import { sessionStorage } from "../modules/sessions.server";
import { getErrorResponse } from "../utils/errorResponses";

import type { Route } from "./+types/api.users.@me.topics";

const setSubscriptionRequestScheme = z.object({
    topicId: z.string(),
    mode: z.enum(["subscribe", "unsubscribe"]),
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
                topicId: form.get("topicId"),
                mode: form.get("mode"),
            });
            if (!result.success) {
                console.error(result.error);
                return getErrorResponse(400);
            }

            if (result.data.mode === "subscribe") {
                await prisma.user.update({
                    where: { id: user.id },
                    data: {
                        topics: {
                            connect: { id: result.data.topicId },
                        },
                    },
                });
            } else if (result.data.mode === "unsubscribe") {
                await prisma.user.update({
                    where: { id: user.id },
                    data: {
                        topics: {
                            disconnect: { id: result.data.topicId },
                        },
                    },
                });
            } else {
                return getErrorResponse(400);
            }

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
