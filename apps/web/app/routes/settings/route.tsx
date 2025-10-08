import { LoaderFunctionArgs } from "@remix-run/node";
import { Outlet, useLoaderData } from "@remix-run/react";
import { useSetAtom } from "jotai";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import type { User } from "@holoyotei/db";

import { sessionStorage } from "~/modules/sessions.server";
import { userAtom } from "~/atoms/user.atom";
import { SettingPageSidebar } from "./sidebar";
import { AdmaxAD } from "~/components/AdmaxAD";

export async function loader({ request }: LoaderFunctionArgs) {
    // セッション情報を取得
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));
    let user: User | null = null;
    if (session.has("user")) {
        user = session.get("user")!;
    }

    return {
        user,
    };
}

export default function Settings() {
    const data = useLoaderData<typeof loader>();
    const { t } = useTranslation();
    const setUser = useSetAtom(userAtom);

    useEffect(() => {
        if (data.user) {
            setUser({
                name: data.user.name ?? t("user.default_name"),
                icon: data.user.icon,
            });
        }
    }, [data.user, setUser, t]);

    return (
        <div className="flex gap-4">
            <div>
                <SettingPageSidebar />
                <div className=" w-fit mt-4 mx-auto">
                    <AdmaxAD width={160} height={600} type="banner" admaxId="7b6de88a320bc268d4408396f14f4808" />
                </div>
            </div>
            <div className=" flex-grow">
                <Outlet />
            </div>
        </div>
    );
}
