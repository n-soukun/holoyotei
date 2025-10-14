import { prisma } from "../lib/prisma";
import { sessionStorage } from "../modules/sessions.server";
import { env } from "../config/env";

import type { Route } from "./+types/api.users.@me";
import { data, redirect } from "react-router";
import { getManagementToken } from "~/modules/managementToken.server";
import { refreshTokenCookie } from "~/modules/refreshToken.server";

export async function loader({ request }: Route.LoaderArgs) {
    const cookie = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookie);

    if (!session.has("user")) {
        throw new Response("Unauthorized", { status: 401 });
    }

    const userId = session.get("user")!.id;

    const user = await prisma.user.findUnique({
        where: { id: userId },
    });

    return { user };
}

export async function action({ request }: Route.ActionArgs) {
    const cookie = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookie);

    if (request.method === "DELETE") {
        try {
            if (!session.has("user")) {
                throw new Response("Unauthorized", { status: 401 });
            }

            const user = session.get("user")!;

            //---- auth0からユーザーデータを削除 ----//
            const endpoint = env.AUTH0_MANAGEMENT_API;

            const token = await getManagementToken();

            // ユーザーIDをemailで取得
            const res = await fetch(`${endpoint}/users-by-email?email=${encodeURIComponent(user.email)}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            if (!res.ok) {
                console.error("Failed to fetch user from Auth0:", await res.text());
                throw new Response("Internal Server Error", { status: 500 });
            }
            const users = await res.json();

            // 該当ユーザーが存在する場合、削除
            if (users.length > 0) {
                const auth0UserId = users[0].user_id;
                const res = await fetch(`${endpoint}/users/${encodeURIComponent(auth0UserId)}`, {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                if (!res.ok) {
                    console.error("Failed to delete user from Auth0:", await res.text());
                    throw new Response("Internal Server Error", { status: 500 });
                }
            }

            //---- DBからユーザーデータを削除 ----//
            try {
                await prisma.user.delete({
                    where: { id: user.id },
                });
            } catch (error) {
                console.error("Failed to delete user from DB:", error);
                throw new Response("Internal Server Error", { status: 500 });
            }
        } catch (error) {
            console.error("Error during user deletion:", error);
            throw new Response("Internal Server Error", { status: 500 });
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

    throw new Response("Method Not Allowed", { status: 405 });
}
