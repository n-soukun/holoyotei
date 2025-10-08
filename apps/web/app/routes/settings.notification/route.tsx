import { ActionFunctionArgs, LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { useTranslation } from "react-i18next";
import type { User } from "@holoyotei/db";

import { sessionStorage } from "../../modules/sessions.server";
import { NotificationSettingForm } from "./form";
import { getErrorResponse } from "../../utils/errorResponses";
import i18n from "../../modules/i18n.server";
import { prisma } from "../../lib/prisma";

export const meta: MetaFunction = ({ data: _data }) => {
    const data = _data as LoaderData;
    return [
        { title: data instanceof Response ? "loading..." : data.title },
        {
            name: "description",
            content: data.description,
        },
        {
            name: "google-adsense-account",
            content: "ca-pub-9997152992819358",
        },
    ];
};

export async function loader({ request }: LoaderFunctionArgs) {
    const t = await i18n.getFixedT(request);

    // セッション情報を取得
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));
    let user: User | null = null;
    if (session.has("user")) {
        user = session.get("user")!;
    }

    if (!user) {
        return new Response(null, {
            status: 302,
            headers: {
                Location: "/login",
            },
        });
    }

    const dbUser = await prisma.user.findUnique({ where: { id: user.id } });

    const title = t("settings.notification.title");
    const description = t("description");

    return {
        user: dbUser,
        title,
        description,
    };
}

export type LoaderData = {
    user: User;
    title: string;
    description: string;
};

export async function action({ request }: ActionFunctionArgs) {
    // セッション情報を取得
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));
    let user: User | null = null;
    if (session.has("user")) {
        user = session.get("user")!;
    }

    if (!user) {
        return getErrorResponse(401);
    }

    const formData = await request.formData();

    await prisma.user.update({
        where: { id: user.id },
        data: {
            notificationGerira: formData.get("notification_gerira") === "true",
            notificationGeriraMode: formData.get("notification_gerira_mode")?.toString() ?? "all",
            notificationMyoshiStartProgram: formData.get("notification_myoshi_start") === "true",
            notificationMyoshiCreateProgram: formData.get("notification_myoshi_create") === "true",
        },
    });

    return Response.json(
        {
            message: "OK",
            status: "success",
        },
        { status: 200 }
    );
}

export default function Settings() {
    const data = useLoaderData<LoaderData>();
    const { t } = useTranslation();
    return (
        <div className=" mx-auto max-w-lg">
            <div className=" mt-4 text-gray-950 text-xl font-bold">{t("settings.notification.setting_name")}</div>
            <div className=" mt-4 text-gray-800 text-base">{t("settings.notification.setting_description")}</div>
            <div className=" mt-8">
                <NotificationSettingForm user={data.user} />
            </div>
        </div>
    );
}
