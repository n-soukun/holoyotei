import { redirect, type ActionFunctionArgs } from "react-router";
import { sessionStorage } from "../modules/sessions.server";
import { env } from "../config/env";

import type { Route } from "./+types/auth.logout";

export const action = async ({ request }: Route.ActionArgs) => {
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));
    const logoutURL = new URL(env.AUTH0_LOGOUT_URL!); // i.e https://YOUR_TENANT.us.auth0.com/v2/logout

    logoutURL.searchParams.set("client_id", env.AUTH0_CLIENT_ID!);
    logoutURL.searchParams.set("returnTo", env.AUTH0_RETURN_TO_URL!);

    return redirect(logoutURL.toString(), {
        headers: {
            "Set-Cookie": await sessionStorage.destroySession(session),
        },
    });
};
