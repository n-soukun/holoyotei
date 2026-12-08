import { useTranslation } from "react-i18next";
import type { User } from "~/types/internalApi";
import { redirect } from "react-router";

import { sessionStorage } from "../../modules/sessions.server";
import { NotificationSettingForm } from "./form";
import { getErrorResponse } from "../../utils/errorResponses";
import { internalApi } from "../../lib/internalApi.server";

import type { Route } from "./+types/route";
import { getInstance } from "~/middlewares/i18next";
import { SettingHeader } from "~/components/SettingHeader";

export const meta = ({ loaderData }: Route.MetaArgs) => {
    return [
        { title: loaderData.title },
        {
            name: "description",
            content: loaderData.description,
        },
        {
            name: "google-adsense-account",
            content: "ca-pub-9997152992819358",
        },
    ];
};

export async function loader({ request, context }: Route.LoaderArgs) {
    const cookie = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookie);

    if (!session.has("user")) {
        throw redirect("/login");
    }

    const userId = session.get("user")!.id;

    const res = await internalApi.users[":userId"].$get({ param: { userId } });
    if (!res.ok) {
        throw getErrorResponse(500);
    }
    const user = await res.json();

    // meta情報
    let { t } = getInstance(context);
    const title = t("settings.notification.title");
    const description = t("description");

    return {
        user: user,
        title,
        description,
    };
}

export type LoaderData = {
    user: User;
    title: string;
    description: string;
};

export async function action({ request }: Route.ActionArgs) {
    const cookie = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookie);

    if (!session.has("user")) {
        throw getErrorResponse(401);
    }

    const userId = session.get("user")!.id;

    const formData = await request.formData();

    const res = await internalApi.users[":userId"].$patch({
        param: { userId },
        json: {
            notificationGerira: formData.get("notification_gerira") === "true",
            notificationGeriraMode: formData.get("notification_gerira_mode") === "myoshi" ? "myoshi" : "all",
            notificationMyoshiStartProgram: formData.get("notification_myoshi_start") === "true",
            notificationMyoshiCreateProgram: formData.get("notification_myoshi_create") === "true",
        },
    });
    if (!res.ok) {
        throw getErrorResponse(500);
    }

    return {
        message: "OK",
        status: "success",
    };
}

export default function Settings({ loaderData }: Route.ComponentProps) {
    const { t } = useTranslation();
    return (
        <div className="w-full">
            <SettingHeader
                title={t("settings.notification.setting_name")}
                description={t("settings.notification.setting_description")}
                color="orange"
            />
            <div className=" px-4 mt-8  mx-auto max-w-lg ">
                <NotificationSettingForm user={loaderData.user} />
            </div>
        </div>
    );
}
