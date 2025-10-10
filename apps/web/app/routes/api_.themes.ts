import { ActionFunctionArgs } from "@remix-run/node";
import { createThemeAction } from "remix-themes";
import { User } from "@holoyotei/db";

import { sessionStorage } from "../modules/sessions.server";
import { themeSessionResolver } from "../modules/theme.server";
import { prisma } from "../lib/prisma";

export const action = async ({ context, request, params }: ActionFunctionArgs) => {
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));

    let user: User | null = null;
    if (session.has("user")) {
        user = session.get("user")!;
    }
    if (user) {
        // ログイン済みの場合は、ユーザー設定を更新
        const reqCopy = request.clone(); // bodyは2回読めないのでコピーを作成
        const text = await reqCopy.text();
        try {
            const json = JSON.parse(text) as { theme: string };
            const theme = json.theme;
            if (theme === "light" || theme === "dark") {
                user = await prisma.user.update({
                    where: { id: user.id },
                    data: { theme },
                });
                session.set("user", user);
            }
        } catch (error) {
            console.error("action json parse error", error);
        }
    }

    // テーマの設定（Cookie）を更新
    const superAction = createThemeAction(themeSessionResolver);
    return superAction({ context, request, params });
};
