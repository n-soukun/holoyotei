import { redirect } from "react-router";
import { authenticator } from "../modules/auth.server";

import type { Route } from "./+types/auth.auth0.callback";
import { sessionStorage } from "../modules/sessions.server";

export const loader = async ({ request }: Route.LoaderArgs) => {
    try {
        try {
            const user = await authenticator.authenticate("auth0", request);

            const session = await sessionStorage.getSession(request.headers.get("Cookie"));

            session.set("user", user);

            return redirect("/", {
                headers: {
                    "Set-Cookie": await sessionStorage.commitSession(session),
                },
            });
        } catch (error) {
            return redirect("/login?error=auth0");
        }
    } catch (error) {
        if (error instanceof Response) throw error;
        if (error instanceof Error) {
            console.error(error.message);
        }

        throw error;
    }
};
