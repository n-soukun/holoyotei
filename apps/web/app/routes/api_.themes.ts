import { createThemeAction } from "remix-themes";

import { sessionStorage } from "../modules/sessions.server";
import { themeSessionResolver } from "../modules/theme.server";
import { internalApi } from "../lib/internalApi.server";

import type { Route } from "./+types/api_.themes";

export const action = async ({ context, request, params }: Route.ActionArgs) => {
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));

    // ユーザーがログインしていればDBのテーマ設定も更新
    if (session.has("user")) {
        const userId = session.get("user")!.id;

        try {
            // requestをsuperActionに渡すためにcloneする
            const text = await request.clone().text();
            const json = JSON.parse(text) as { theme: string };
            const theme = json.theme;
            if (theme === "light" || theme === "dark") {
                const res = await internalApi.users[":userId"].$patch({ param: { userId }, json: { theme } });
                if (!res.ok) {
                    throw new Error(`Internal API responded ${res.status}`);
                }
            }
        } catch (error) {
            console.error("Failed to update user theme:", error);
        }
    }

    // テーマの設定（Cookie）を更新
    const superAction = createThemeAction(themeSessionResolver);
    return superAction({ context, request, params });
};
