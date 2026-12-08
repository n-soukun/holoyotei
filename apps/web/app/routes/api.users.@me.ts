import { internalApiAs, toErrorResponse } from "../lib/internalApi.server";
import { sessionStorage } from "../modules/sessions.server";

import type { Route } from "./+types/api.users.@me";
import { data } from "react-router";
import { requireAuth } from "~/modules/accessToken.server";
import { refreshTokenCookie } from "~/modules/refreshToken.server";
import { getErrorResponse } from "~/utils/errorResponses";

export async function loader({ request }: Route.LoaderArgs) {
    const { accessToken, headers } = await requireAuth(request);

    const res = await internalApiAs(accessToken).me.$get();
    const user = res.ok ? await res.json() : null;

    return data({ user }, { headers });
}

export async function action({ request }: Route.ActionArgs) {
    if (request.method !== "DELETE") {
        throw getErrorResponse(405);
    }

    const { accessToken, session } = await requireAuth(request);

    // Auth0 と DB からのユーザー削除は worker が行う
    const res = await internalApiAs(accessToken).me.$delete();
    if (!res.ok) {
        console.error("Failed to delete user:", res.status);
        throw res.status === 404 ? toErrorResponse(res) : getErrorResponse(500);
    }

    const headers = new Headers();

    headers.append("Set-Cookie", await sessionStorage.destroySession(session));
    headers.append("Set-Cookie", await refreshTokenCookie.serialize("", { maxAge: 0 }));

    // セッションを破棄する
    return data(
        {
            message: "Account deleted",
            status: "success",
        },
        {
            headers: headers,
        }
    );
}
