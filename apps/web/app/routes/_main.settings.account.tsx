import { requireAuthOrRedirect } from "~/modules/accessToken.server";

import type { Route } from "./+types/_main.settings.account";
import { useTranslation } from "react-i18next";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { data, useFetcher } from "react-router";
import { Button } from "~/components/ui/button";
import { SettingHeader } from "~/components/SettingHeader";
import { internalApiAs } from "~/lib/internalApi.server";
import { getErrorResponse } from "~/utils/errorResponses";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export const meta = ({ loaderData }: Route.MetaArgs) => {
    return [
        { title: loaderData.title },
        {
            name: "description",
            content: "箱推し勢ホロリス必見！！24時間ホロ沼に浸かるために作られた配信情報まとめサイト！",
        },
        {
            name: "google-adsense-account",
            content: "ca-pub-9997152992819358",
        },
    ];
};

export async function loader({ request }: Route.LoaderArgs) {
    const { accessToken, session, headers } = await requireAuthOrRedirect(request);

    let provider = "unknown";
    if (session.has("provider")) {
        provider = session.get("provider");
    }

    const res = await internalApiAs(accessToken).me.$get();
    if (!res.ok) {
        throw getErrorResponse(500);
    }
    const user = await res.json();

    const title = "アカウント設定 | ホロよてい";

    return data(
        {
            title,
            user,
            provider,
        },
        { headers }
    );
}

export default function AcountSetting({ loaderData }: Route.ComponentProps) {
    const { t } = useTranslation();
    const { user, provider } = loaderData;
    const fetcher = useFetcher();

    const [changeMailSentCount, setChangeMailSentCount] = useState(0);

    const handleLogout = () => {
        fetcher.submit(new FormData(), { method: "post", action: "/auth/logout" });
    };

    const [deleting, setDeleting] = useState(false);

    const handleDeleteAccount = async () => {
        if (!confirm(t("settings.account.delete_account_confirm")!)) return;
        setDeleting(true);
        try {
            // fetcher.submit は失敗しても例外にならないため、応答を見て確かめる
            const res = await fetch("/api/users/@me", { method: "DELETE" });
            if (!res.ok) throw new Error(`Failed to delete account: ${res.status}`);
        } catch (error) {
            console.error(error);
            toast.error(t("settings.account.delete_account_error"));
            setDeleting(false);
            return;
        }
        // ページを読み込み直して、画面に残っているユーザー情報も消す
        window.location.assign("/goodbye");
    };

    const handleChangePassword = async () => {
        const res = await fetch("/auth/change-password", { method: "post" });
        if (!res.ok) {
            return toast.error(t("settings.account.change_password_toast_error"));
        }
        const data = await res.json();
        if (!data.success) {
            if (data.error === "NOT_FOUND_USER") {
                return toast.error(t("settings.account.is_not_db_user"));
            } else {
                return toast.error(t("settings.account.change_password_toast_error"));
            }
        } else {
            setChangeMailSentCount(30);
            toast.success(t("settings.account.change_password_toast"));
        }
    };

    // カウントが1以上ならカウントを1秒ずつ減らす
    useEffect(() => {
        if (changeMailSentCount > 0) {
            const timer = setTimeout(() => {
                setChangeMailSentCount((count) => count - 1);
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [changeMailSentCount]);

    return (
        <div className=" w-full">
            <SettingHeader
                title={t("settings.account.setting_name")}
                description={t("settings.account.setting_description")}
                color="blue"
            />
            <div className=" px-4 mt-8  mx-auto max-w-lg ">
                <div className=" font-bold text-lg mb-4">{t("settings.account.account_info")}</div>
                <div className=" bg-card border border-border rounded-lg p-4">
                    <div className=" flex items-center">
                        <Avatar className=" w-12 h-12">
                            <AvatarImage src={user.icon ?? ""} />
                            <AvatarFallback>{user.name?.slice(0, 1).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <div className=" ml-4">
                            <div className=" text-xl">{user.name}</div>
                            <div className=" mt-1 text-muted-foreground font-normal text-sm">{user.email}</div>
                        </div>
                    </div>
                </div>
                <div className=" mt-4 w-full text-left flex items-center gap-4 bg-card border border-border rounded-lg p-4">
                    {provider !== "auth0" ? (
                        <div className="grow">
                            <div className=" font-medium text-sm">{t("settings.account.is_not_db_user")}</div>
                            <div className=" mt-1 text-[0.8rem] text-muted-foreground">
                                {t("settings.account.is_not_db_user_description")}
                            </div>
                        </div>
                    ) : (
                        <>
                            <div className="grow">
                                <div className=" font-medium text-sm">{t("settings.account.change_password")}</div>
                                <div className=" mt-1 text-[0.8rem] text-muted-foreground">
                                    {t("settings.account.change_password_description")}
                                </div>
                            </div>
                            {changeMailSentCount > 0 ? (
                                <Button variant="secondary" disabled>
                                    {t("settings.account.change_password_button_sent", { count: changeMailSentCount })}
                                </Button>
                            ) : (
                                <Button variant="secondary" onClick={handleChangePassword}>
                                    {t("settings.account.change_password_button")}
                                </Button>
                            )}
                        </>
                    )}
                </div>
                <div className=" font-bold text-lg mt-8 mb-4">{t("settings.account.manage")}</div>
                <div className=" w-full text-left flex items-center gap-4 bg-card border border-border rounded-lg p-4">
                    <div className="grow">
                        <div className=" font-medium text-sm">{t("account_menu.logout")}</div>
                        <div className=" mt-1 text-[0.8rem] text-muted-foreground">
                            {t("settings.account.logout_description")}
                        </div>
                    </div>
                    <Button variant="secondary" onClick={handleLogout}>
                        {t("account_menu.logout")}
                    </Button>
                </div>
                <div className="w-full mt-4 text-left flex items-center gap-4 bg-card border border-border rounded-lg p-4">
                    <div className="grow">
                        <div className=" font-medium text-sm">{t("settings.account.delete_account")}</div>
                        <div className=" mt-1 text-[0.8rem] text-sm text-muted-foreground">
                            {t("settings.account.delete_account_description")}
                        </div>
                    </div>
                    <Button variant="destructive" onClick={handleDeleteAccount} disabled={deleting}>
                        {t("settings.account.delete_account_button")}
                    </Button>
                </div>
            </div>
        </div>
    );
}
