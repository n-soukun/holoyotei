import { createThemeAction } from "remix-themes";

import { getAuth, withAuthHeaders } from "../modules/accessToken.server";
import { themeSessionResolver } from "../modules/theme.server";
import { internalApiAs } from "../lib/internalApi.server";

import type { Route } from "./+types/api_.themes";

export const action = async ({ context, request, params }: Route.ActionArgs) => {
    const { accessToken, headers: authHeaders } = await getAuth(request);

    // ユーザーがログインしていればDBのテーマ設定も更新
    if (accessToken) {
        try {
            // requestをsuperActionに渡すためにcloneする
            const text = await request.clone().text();
            const json = JSON.parse(text) as { theme: string };
            const theme = json.theme;
            if (theme === "light" || theme === "dark") {
                const res = await internalApiAs(accessToken).me.$patch({ json: { theme } });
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
    const response = await superAction({ context, request, params });
    return response instanceof Response ? withAuthHeaders(response, authHeaders) : response;
};
