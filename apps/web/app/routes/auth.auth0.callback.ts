import { redirect } from "react-router";
import { authenticator } from "../modules/auth.server";

import type { Route } from "./+types/auth.auth0.callback";
import { sessionStorage } from "../modules/sessions.server";
import { refreshTokenCookie } from "~/modules/refreshToken.server";
import { getErrorResponse } from "~/utils/errorResponses";

export const loader = async ({ request }: Route.LoaderArgs) => {
    try {
        try {
            const { accessToken, refreshToken, profile, provider } = await authenticator.authenticate("auth0", request);

            const session = await sessionStorage.getSession(request.headers.get("Cookie"));

            // セッションにユーザー情報とトークンを保存
            session.set("user", { id: profile.id, email: profile.email });
            session.set("accessToken", accessToken);
            session.set("provider", provider);

            const sessionCookie = await sessionStorage.commitSession(session);
            const refreshCookie = refreshToken ? await refreshTokenCookie.serialize(refreshToken) : undefined;

            const headers = new Headers();
            headers.append("Set-Cookie", sessionCookie);
            if (refreshCookie) {
                headers.append("Set-Cookie", refreshCookie);
            }

            return redirect("/", {
                headers: headers,
            });
        } catch (error) {
            return redirect("/login?error=auth0");
        }
    } catch (error) {
        if (error instanceof Response) {
            console.error("Auth0 callback error:", await error.text());
            throw getErrorResponse(500);
        }
        if (error instanceof Error) {
            console.error(error.message);
        }

        throw getErrorResponse(500);
    }
};
