import { redirect } from "react-router";
import { Outlet } from "react-router";
import { useSetAtom } from "jotai";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import type { User } from "@holoyotei/db";

import { sessionStorage } from "~/modules/sessions.server";
import { userAtom } from "~/atoms/user.atom";
import { SettingPageSidebar } from "./sidebar";
import { AdmaxAD } from "~/components/AdmaxAD";

import { Route } from "./+types/route";

export async function loader({ request }: Route.LoaderArgs) {
    // セッション情報を取得
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));
    let user: User | null = null;
    if (session.has("user")) {
        user = session.get("user")!;
    }

    if (!user) {
        return redirect("/login");
    }

    return {
        user,
    };
}

export default function Settings({ loaderData }: Route.ComponentProps) {
    const { t } = useTranslation();
    const setUser = useSetAtom(userAtom);

    useEffect(() => {
        if (loaderData.user) {
            setUser({
                name: loaderData.user.name ?? t("user.default_name"),
                icon: loaderData.user.icon,
            });
        }
    }, [loaderData.user, setUser, t]);

    return <Outlet />;
}
