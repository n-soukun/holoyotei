import { internalApi, toErrorResponse } from "../lib/internalApi.server";
import { sessionStorage } from "../modules/sessions.server";

import type { Route } from "./+types/api.users.@me";
import { data } from "react-router";
import { refreshTokenCookie } from "~/modules/refreshToken.server";
import { getErrorResponse } from "~/utils/errorResponses";

export async function loader({ request }: Route.LoaderArgs) {
    const cookie = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookie);

    if (!session.has("user")) {
        throw getErrorResponse(401);
    }

    const userId = session.get("user")!.id;

    const res = await internalApi.users[":userId"].$get({ param: { userId } });
    const user = res.ok ? await res.json() : null;

    return { user };
}

export async function action({ request }: Route.ActionArgs) {
    const cookie = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookie);

    if (!session.has("user")) {
        throw getErrorResponse(401);
    }

    if (request.method === "DELETE") {
        const user = session.get("user")!;

        // Auth0 と DB からのユーザー削除は worker が行う
        const res = await internalApi.users[":userId"].$delete({ param: { userId: user.id } });
        if (!res.ok) {
            console.error("Failed to delete user:", res.status);
            throw res.status === 404 ? toErrorResponse(res) : getErrorResponse(500);
        }

        const headers = new Headers();

        session.unset("user");
        headers.append("Set-Cookie", await sessionStorage.destroySession(session));
        headers.append("Set-Cookie", await refreshTokenCookie.serialize("", { maxAge: 0 }));

        // セッションを破棄してリダイレクト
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

    throw getErrorResponse(405);
}
