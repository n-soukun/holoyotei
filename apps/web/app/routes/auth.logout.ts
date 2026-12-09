import { redirect } from "react-router";
import { sessionStorage } from "../modules/sessions.server";
import { refreshTokenCookie, revokeRefreshToken } from "~/modules/refreshToken.server";
import { env } from "../config/env";

import type { Route } from "./+types/auth.logout";

export const action = async ({ request }: Route.ActionArgs) => {
    const cookieHeader = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookieHeader);

    // Cookie を消すだけでは、盗まれたリフレッシュトークンが使えてしまうため Auth0 側でも失効させる
    const refreshToken = await refreshTokenCookie.parse(cookieHeader);
    if (refreshToken) {
        try {
            await revokeRefreshToken(refreshToken);
        } catch (error) {
            // 失効に失敗してもログアウト（Cookie の削除）は続ける
            console.error("Failed to revoke refresh token:", error);
        }
    }
    const logoutURL = new URL(`https://${env.AUTH0_DOMAIN}/v2/logout`); // i.e https://YOUR_TENANT.us.auth0.com/v2/logout

    logoutURL.searchParams.set("client_id", env.AUTH0_CLIENT_ID!);
    logoutURL.searchParams.set("returnTo", env.AUTH0_RETURN_TO_URL!);

    const headers = new Headers();
    headers.append("Set-Cookie", await sessionStorage.destroySession(session));
    headers.append("Set-Cookie", await refreshTokenCookie.serialize("", { maxAge: 0 }));

    return redirect(logoutURL.toString(), {
        headers,
    });
};
