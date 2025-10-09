import { useTranslation } from "react-i18next";
import { Link as RemixLink } from "@remix-run/react";
import { useState } from "react";
import { IoNotifications, IoNotificationsOutline, IoSettingsOutline } from "react-icons/io5";
import clsx from "clsx";
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover";
import { ScrollArea } from "~/components/ui/scroll-area";
import { useNotificationHistory } from "~/hooks/useNotificationHistory";
import { useFormattedDate } from "~/hooks/useFormattedDate";
import { Link } from "./Link";

export interface NotificationPopoverProps {
    className?: string;
    onClose?: () => void;
}

export const NotificationPopover = ({ className = "", onClose }: NotificationPopoverProps) => {
    const { t } = useTranslation();
    const [open, setOpen] = useState(false);
    const { notifications, setReadAll, setClick } = useNotificationHistory();
    const formatDate = useFormattedDate();

    const unreadCount = notifications.filter((n) => !n.read).length;

    const handleOpenChange = (nextOpen: boolean) => {
        if (!nextOpen) {
            if (onClose) onClose();
        } else {
            setReadAll();
        }
        setOpen(nextOpen);
    };

    return (
        <Popover open={open} onOpenChange={handleOpenChange}>
            <PopoverTrigger asChild>
                <button
                    className={clsx(
                        " relative p-1.5 rounded-full text-gray-700  transition-colors duration-200",
                        "hover:bg-orange-100 hover:text-orange-500 focus:outline-none focus-visible:bg-orange-100 focus-visible:text-orange-500",
                        open && "text-orange-500",
                        className
                    )}
                >
                    {open ? <IoNotifications className=" size-6" /> : <IoNotificationsOutline className=" size-6" />}
                    {unreadCount ? (
                        <div className=" absolute top-1 right-1 w-2 h-2 bg-orange-500 rounded-full"></div>
                    ) : null}
                </button>
            </PopoverTrigger>
            <PopoverContent className=" p-0 border-gray-200 w-96">
                <div className=" flex items-center p-1 border-b border-gray-200">
                    <div className=" flex-grow px-2 py-1 text-lg text-gray-800 font-bold">{t("notification")}</div>
                    <RemixLink
                        className=" p-2 rounded-full text-gray-800 hover:bg-gray-100 hover:text-orange-500 transition-colors duration-200"
                        to="/settings/notification"
                        onClick={() => setOpen(false)}
                    >
                        <IoSettingsOutline className=" size-5" />
                    </RemixLink>
                </div>
                <ScrollArea className=" h-80">
                    {notifications.length > 0 ? (
                        notifications.map((data) => (
                            <Link
                                key={data.id}
                                href={data.url}
                                target="_blank"
                                rel="noreferrer"
                                className=" block"
                                onClick={() => setClick(data.id)}
                            >
                                <div className=" group flex gap-3 p-3 border-b border-gray-200 hover:bg-gray-100 transition-colors duration-200">
                                    <div className=" relative flex-shrink-0 w-12 h-12 rounded-full bg-gray-200">
                                        <img src={data.icon ?? ""} alt="" className=" w-12 h-12 rounded-full" />
                                        {!data.click ? (
                                            <div className=" absolute top-0 left-0 w-3 h-3 rounded-full bg-orange-500 border-2 border-white group-hover:border-gray-100 transition-colors duration-200"></div>
                                        ) : null}
                                    </div>
                                    <div className=" flex-grow">
                                        <div className=" text-sm text-gray-950 font-semibold">{data.title}</div>
                                        <div className=" text-xs text-gray-700">{data.body}</div>
                                        <div className="mt-2 text-xs text-gray-700">
                                            {formatDate(new Date(data.timestamp), "relative")}
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <div className=" p-4 text-center text-gray-600">{t("notification_empty")}</div>
                    )}
                </ScrollArea>
            </PopoverContent>
        </Popover>
    );
};
