import { redirect } from "react-router";

import type { Route } from "./+types/auth0.callback";

import { authenticator } from "~/services/auth.server";
import { sessionStorage } from "~/services/sessions.server";
import { refreshTokenCookie } from "~/services/refreshToken.server";
import { createErrorResponse } from "~/utils/errorResponses";

export const loader = async ({ request }: Route.LoaderArgs) => {
    try {
        try {
            const { accessToken, refreshToken, profile, provider } =
                await authenticator.authenticate("auth0", request);

            const session = await sessionStorage.getSession(
                request.headers.get("Cookie")
            );

            // セッションにユーザー情報とトークンを保存
            session.set("user", profile);
            session.set("accessToken", accessToken);
            session.set("provider", provider);

            const sessionCookie = await sessionStorage.commitSession(session);
            const refreshCookie = refreshToken
                ? await refreshTokenCookie.serialize(refreshToken)
                : undefined;

            const headers = new Headers();
            headers.append("Set-Cookie", sessionCookie);
            if (refreshCookie) {
                headers.append("Set-Cookie", refreshCookie);
            }

            return redirect("/app", {
                headers: headers,
            });
        } catch (error) {
            console.error("Auth0 authentication failed:", error);
            return redirect("/login?error=auth0");
        }
    } catch (error) {
        if (error instanceof Response) {
            console.error("Auth0 callback error:", await error.text());
            throw createErrorResponse(500);
        }
        if (error instanceof Error) {
            console.error(error.message);
        }

        throw createErrorResponse(500);
    }
};
