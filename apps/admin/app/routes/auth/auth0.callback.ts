import { redirect } from "react-router";

import type { Route } from "./+types/auth0.callback";

import { authenticator } from "~/services/auth.server";
import { checkAdminToken } from "~/services/accessToken.server";
import { sessionStorage } from "~/services/sessions.server";
import { refreshTokenCookie } from "~/services/refreshToken.server";

export const loader = async ({ request }: Route.LoaderArgs) => {
    let result;
    try {
        result = await authenticator.authenticate("auth0", request);
    } catch (error) {
        console.error("Auth0 authentication failed:", error);
        return redirect("/login?error=auth0");
    }
    const { accessToken, refreshToken, profile, provider } = result;

    // 管理者の権限（Auth0 の権限 admin）があるかを worker で確認する
    let check;
    try {
        check = await checkAdminToken(accessToken);
    } catch (error) {
        // worker に届かない・想定外の応答
        console.error("Failed to check admin permission:", error);
        return redirect("/login?error=unavailable");
    }
    if (check === "forbidden") return redirect("/login?error=forbidden");
    if (check !== "ok") return redirect("/login?error=auth0");

    const session = await sessionStorage.getSession(request.headers.get("Cookie"));
    session.set("user", profile);
    session.set("accessToken", accessToken);
    session.set("provider", provider);

    const headers = new Headers();
    headers.append("Set-Cookie", await sessionStorage.commitSession(session));
    if (refreshToken) {
        headers.append("Set-Cookie", await refreshTokenCookie.serialize(refreshToken));
    }

    return redirect("/app", { headers });
};
