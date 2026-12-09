"use client";

import { z } from "zod";
import { useEffect, useState } from "react";
import { Resolver, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFetcher } from "react-router";
import { IoAlertCircle } from "react-icons/io5";
import { useTranslation } from "react-i18next";
import type { User } from "~/types/internalApi";

import { Button } from "../../components/ui/button";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "../../components/ui/form";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "../../components/ui/select";
import { Switch } from "../../components/ui/switch";
import { useBeforeUnload } from "../../hooks/useBeforeUnload";
import { useNavigationBlocker } from "../../hooks/useNavigationBlocker";
import { clsx } from "clsx";
import { toast } from "sonner";
import type { NotificationActionData } from "./route";

const formSchema = z.object({
    notification_gerira: z.boolean(),
    notification_gerira_mode: z.string(),
    notification_myoshi_start: z.boolean(),
    notification_myoshi_create: z.boolean(),
});

export interface NotificationSettingFormProps {
    user: User;
}

export const NotificationSettingForm = ({ user }: NotificationSettingFormProps) => {
    const { t } = useTranslation();
    const fetcher = useFetcher<NotificationActionData>();

    // 保存に失敗したら知らせる（変更内容はフォームに残る）
    useEffect(() => {
        if (fetcher.state === "idle" && fetcher.data?.status === "error") {
            toast.error(t("settings.save_error"));
        }
    }, [fetcher.state, fetcher.data, t]);
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema) as unknown as Resolver<z.infer<typeof formSchema>>,
        values: {
            notification_gerira: user.notificationGerira,
            notification_gerira_mode: user.notificationGeriraMode,
            notification_myoshi_start: user.notificationMyoshiStartProgram,
            notification_myoshi_create: user.notificationMyoshiCreateProgram,
        },
    });

    useEffect(() => {
        form.reset({
            notification_gerira: user.notificationGerira,
            notification_gerira_mode: user.notificationGeriraMode,
            notification_myoshi_start: user.notificationMyoshiStartProgram,
            notification_myoshi_create: user.notificationMyoshiCreateProgram,
        });
    }, [user]);

    const [enableMyoshi, setEnableMyoshi] = useState(
        user.notificationMyoshiStartProgram || user.notificationMyoshiCreateProgram
    );

    const myoshiStart = form.watch("notification_myoshi_start");
    const myoshiCreate = form.watch("notification_myoshi_create");

    useEffect(() => {
        if (myoshiStart || myoshiCreate) {
            setEnableMyoshi(true);
        } else {
            setEnableMyoshi(false);
        }
    }, [myoshiStart, myoshiCreate]);

    const handleenableMyoshiSwitchChange = (checked: boolean) => {
        setEnableMyoshi(checked);
        if (checked) {
            // CがオンになったらAとBをデフォルト値に
            form.setValue("notification_myoshi_start", true, { shouldDirty: true });
            form.setValue("notification_myoshi_create", false, { shouldDirty: true });
        } else {
            // CがオフになったらAとBをオフに
            form.setValue("notification_myoshi_start", false, { shouldDirty: true });
            form.setValue("notification_myoshi_create", false, { shouldDirty: true });
        }
    };

    function onReset() {
        form.reset({
            notification_gerira: user.notificationGerira,
            notification_gerira_mode: user.notificationGeriraMode,
            notification_myoshi_start: user.notificationMyoshiStartProgram,
            notification_myoshi_create: user.notificationMyoshiCreateProgram,
        });
    }

    function onSubmit(values: z.infer<typeof formSchema>) {
        fetcher.submit(values, { method: "POST" });
    }

    useBeforeUnload(form.formState.isDirty);
    useNavigationBlocker(form.formState.isDirty, t("alert.unsaved_changes"));

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <div>
                    <FormField
                        control={form.control}
                        name="notification_gerira"
                        render={({ field }) => (
                            <FormItem className="flex items-center justify-between gap-4">
                                <div>
                                    <FormLabel className=" text-card-foreground font-semibold text-base">
                                        {t("settings.notification.guerrilla_stream")}
                                    </FormLabel>
                                    <FormDescription className=" text-muted-foreground text-sm">
                                        {t("settings.notification.guerrilla_stream_description")}
                                    </FormDescription>
                                </div>
                                <FormControl>
                                    <Switch checked={field.value} onCheckedChange={field.onChange} />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="notification_gerira_mode"
                        render={({ field }) => (
                            <FormItem className="flex items-center justify-between gap-4 bg-card border border-border p-4 mt-4 rounded-lg">
                                <div className="m-0">
                                    <FormLabel>{t("settings.notification.notification_mode")}</FormLabel>
                                    <FormDescription>
                                        {t("settings.notification.notification_mode_description")}
                                    </FormDescription>
                                </div>
                                <Select onValueChange={field.onChange} value={field.value}>
                                    <FormControl>
                                        <SelectTrigger className=" w-32 m-0">
                                            <SelectValue placeholder={t("settings.notification.notification_mode")} />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="all">
                                            {t("settings.notification.notification_mode_all")}
                                        </SelectItem>
                                        <SelectItem value="myoshi">
                                            {t("settings.notification.notification_mode_myoshi")}
                                        </SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <div className=" mt-8">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <div className=" text-card-foreground font-semibold text-base">
                                {t("settings.notification.myoshi")}
                            </div>
                            <div className=" text-muted-foreground text-sm">
                                {t("settings.notification.myoshi_description")}
                            </div>
                        </div>
                        <Switch checked={enableMyoshi} onCheckedChange={handleenableMyoshiSwitchChange} />
                    </div>
                    <div className="bg-card border border-border p-4 mt-4 rounded-lg">
                        <FormField
                            control={form.control}
                            name="notification_myoshi_start"
                            render={({ field }) => (
                                <FormItem className="flex items-center justify-between gap-4">
                                    <div className="m-0">
                                        <FormLabel>{t("settings.notification.myoshi_stream_start")}</FormLabel>
                                        <FormDescription>
                                            {t("settings.notification.myoshi_stream_start_description")}
                                        </FormDescription>
                                    </div>
                                    <FormControl>
                                        <Switch
                                            className="m-0"
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="notification_myoshi_create"
                            render={({ field }) => (
                                <FormItem className="flex items-center justify-between gap-4 mt-4">
                                    <div className="m-0">
                                        <FormLabel>{t("settings.notification.myoshi_stream_create")}</FormLabel>
                                        <FormDescription>
                                            {t("settings.notification.myoshi_stream_create_description")}
                                        </FormDescription>
                                    </div>
                                    <FormControl>
                                        <Switch
                                            className="m-0"
                                            checked={field.value}
                                            onCheckedChange={field.onChange}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>
                <div
                    className={clsx(
                        " mt-4 sticky bottom-0 flex items-center p-2 bg-card border border-border rounded-lg shadow-md",
                        form.formState.isDirty ? "animate-toast-enter" : " hidden"
                    )}
                >
                    <div className=" mx-2 grow flex items-center">
                        <span className=" text-lg/5">
                            <IoAlertCircle />
                        </span>
                        <span className=" ml-2 text-sm/5 text-card-foreground font-semibold">
                            {t("settings.save_alert")}
                        </span>
                    </div>
                    <div className=" ml-4 flex items-center gap-2">
                        <Button type="reset" variant="ghost" onClick={onReset}>
                            {t("button_text.cancel")}
                        </Button>
                        <Button type="submit">{t("button_text.save")}</Button>
                    </div>
                </div>
            </form>
        </Form>
    );
};
