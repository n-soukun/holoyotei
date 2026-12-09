import { redirect } from "react-router";
import { authenticator } from "../modules/auth.server";

import type { Route } from "./+types/auth.auth0.callback";
import { sessionStorage } from "../modules/sessions.server";
import { refreshTokenCookie } from "~/modules/refreshToken.server";

export const loader = async ({ request }: Route.LoaderArgs) => {
    let result;
    try {
        result = await authenticator.authenticate("auth0", request);
    } catch (error) {
        // 原因を調べられるようにログに残す（Response で投げられた場合は本文を出す）
        console.error("Auth0 callback error:", error instanceof Response ? await error.text() : error);
        return redirect("/login?error=auth0");
    }
    const { accessToken, refreshToken, profile, provider } = result;

    const session = await sessionStorage.getSession(request.headers.get("Cookie"));

    // セッションにユーザー情報とトークンを保存
    session.set("user", { id: profile.id, email: profile.email });
    session.set("accessToken", accessToken);
    session.set("provider", provider);

    const headers = new Headers();
    headers.append("Set-Cookie", await sessionStorage.commitSession(session));
    if (refreshToken) {
        headers.append("Set-Cookie", await refreshTokenCookie.serialize(refreshToken));
    }

    return redirect("/", { headers });
};
