import { env } from "../config/env";
import { sessionStorage } from "~/modules/sessions.server";

import type { Route } from "./+types/auth.logout";

export const action = async ({ request }: Route.ActionArgs) => {
    const cookie = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookie);

    if (!session.has("user")) {
        throw new Response("Unauthorized", { status: 401 });
    }

    const userEmail = session.get("user")!.email;

    const changePasswordURL = new URL(`https://${env.AUTH0_DOMAIN}/dbconnections/change_password`);

    const res = await fetch(changePasswordURL.toString(), {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            client_id: env.AUTH0_CLIENT_ID,
            email: userEmail,
            connection: "Username-Password-Authentication",
        }),
    });

    console.log("Change password response:", res);

    if (!res.ok) {
        if (res.status === 404) {
            return {
                success: false,
                error: "NOT_FOUND_USER",
            };
        } else {
            throw new Response("Failed to send change password email", { status: 500 });
        }
    }

    return {
        success: true,
    };
};
