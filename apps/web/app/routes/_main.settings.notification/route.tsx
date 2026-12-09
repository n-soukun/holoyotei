import { useTranslation } from "react-i18next";
import type { User } from "~/types/internalApi";
import { data } from "react-router";

import { requireAuth, requireAuthOrRedirect } from "../../modules/accessToken.server";
import { NotificationSettingForm } from "./form";
import { getErrorResponse } from "../../utils/errorResponses";
import { internalApiAs } from "../../lib/internalApi.server";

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
    const { accessToken, headers } = await requireAuthOrRedirect(request);

    const res = await internalApiAs(accessToken).me.$get();
    if (!res.ok) {
        throw getErrorResponse(500);
    }
    const user = await res.json();

    // meta情報
    let { t } = getInstance(context);
    const title = t("settings.notification.title");
    const description = t("description");

    return data(
        {
            user: user,
            title,
            description,
        },
        { headers }
    );
}

export type LoaderData = {
    user: User;
    title: string;
    description: string;
};

export type NotificationActionData = { message: string; status: "success" | "error" };

export async function action({ request }: Route.ActionArgs) {
    const { accessToken, headers } = await requireAuth(request);

    const formData = await request.formData();

    const res = await internalApiAs(accessToken).me.$patch({
        json: {
            notificationGerira: formData.get("notification_gerira") === "true",
            notificationGeriraMode: formData.get("notification_gerira_mode") === "myoshi" ? "myoshi" : "all",
            notificationMyoshiStartProgram: formData.get("notification_myoshi_start") === "true",
            notificationMyoshiCreateProgram: formData.get("notification_myoshi_create") === "true",
        },
    });
    if (!res.ok) {
        // エラー画面にせず、フォームで失敗を知らせる
        console.error("Failed to update notification settings:", res.status);
        return data({ message: "Failed to save", status: "error" } satisfies NotificationActionData, {
            status: 500,
            headers,
        });
    }

    return data({ message: "OK", status: "success" } satisfies NotificationActionData, { headers });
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
