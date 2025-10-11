import { ActionFunctionArgs, LoaderFunctionArgs, MetaFunction } from "react-router";
import { useLoaderData } from "react-router";
import { useTranslation } from "react-i18next";
import type { User } from "@holoyotei/db";

import { sessionStorage } from "../../modules/sessions.server";
import { NotificationSettingForm } from "./form";
import { getErrorResponse } from "../../utils/errorResponses";
import { prisma } from "../../lib/prisma";

import type { Route } from "./+types/route";
import { getInstance } from "~/middlewares/i18next";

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
    let { t } = getInstance(context);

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

    if (!dbUser) {
        return getErrorResponse(401);
    }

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

export async function action({ request }: Route.ActionArgs) {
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

export default function Settings({ loaderData }: Route.ComponentProps) {
    const { t } = useTranslation();
    return (
        <div className=" mx-auto max-w-lg">
            <div className=" mt-4 text-gray-950 text-xl font-bold">{t("settings.notification.setting_name")}</div>
            <div className=" mt-4 text-gray-800 text-base">{t("settings.notification.setting_description")}</div>
            <div className=" mt-8">
                <NotificationSettingForm user={loaderData.user} />
            </div>
        </div>
    );
}
