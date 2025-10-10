import { useTranslation } from "react-i18next";
import { Link as RemixLink } from "@remix-run/react";
import { useState } from "react";
import { IoNotifications, IoNotificationsOutline, IoSettingsOutline } from "react-icons/io5";
import clsx from "clsx";
import he from "he";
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
                        "dark:text-gray-300",
                        "dark:hover:bg-orange-900 dark:hover:text-orange-500 dark:focus:outline-none dark:focus-visible:bg-orange-100 dark:focus-visible:text-orange-500",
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
            <PopoverContent className=" p-0 w-96">
                <div className={clsx(" flex items-center p-1 border-b border-gray-200", "dark:border-gray-800")}>
                    <div className={clsx(" flex-grow px-2 py-1 text-lg text-gray-800 font-bold", "dark:text-gray-200")}>
                        {t("notification")}
                    </div>
                    <RemixLink
                        className={clsx(
                            " p-2 rounded-full transition-colors duration-200",
                            "text-gray-800 hover:bg-gray-100 hover:text-orange-500",
                            "dark:text-gray-200 dark:hover:bg-gray-900"
                        )}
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
                                <div
                                    className={clsx(
                                        " group flex gap-3 p-3 border-b border-gray-200 hover:bg-gray-100 transition-colors duration-200",
                                        "dark:border-gray-800 dark:hover:bg-gray-900"
                                    )}
                                >
                                    <div
                                        className={clsx(
                                            " relative flex-shrink-0 w-12 h-12 rounded-full bg-gray-200",
                                            "dark:bg-gray-800"
                                        )}
                                    >
                                        <img src={data.icon ?? ""} alt="" className=" w-12 h-12 rounded-full" />
                                        {!data.click ? (
                                            <div
                                                className={clsx(
                                                    " absolute top-0 left-0 w-3 h-3 rounded-full transition-colors duration-200",
                                                    "bg-orange-500 border-2 border-white group-hover:border-gray-100",
                                                    "dark:border-gray-950 group-hover:dark:border-gray-900"
                                                )}
                                            ></div>
                                        ) : null}
                                    </div>
                                    <div className=" flex-grow">
                                        <div
                                            className={clsx(
                                                " text-sm text-gray-950 font-semibold",
                                                "dark:text-gray-50"
                                            )}
                                        >
                                            {he.decode(data.title)}
                                        </div>
                                        <div className=" text-xs text-gray-700 dark:text-gray-300">
                                            {he.decode(data.body)}
                                        </div>
                                        <div className="mt-2 text-xs text-gray-700 dark:text-gray-300">
                                            {formatDate(new Date(data.timestamp), "relative")}
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))
                    ) : (
                        <div className=" p-4 text-center text-gray-600 dark:text-gray-400">
                            {t("notification_empty")}
                        </div>
                    )}
                </ScrollArea>
            </PopoverContent>
        </Popover>
    );
};
