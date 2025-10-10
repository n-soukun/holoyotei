import { clsx } from "clsx";
import { useTranslation } from "react-i18next";

export interface TotalLiveViewrsWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
    viewers: number;
}

export const TotalLiveViewrsWidget = ({ viewers, className, ...props }: TotalLiveViewrsWidgetProps) => {
    const { t } = useTranslation();
    return (
        <div
            className={clsx(
                "flex items-center p-3.5 rounded-lg text-sm font-bold",
                "bg-gray-100 text-gray-900",
                "dark:bg-zinc-900 dark:text-zinc-100",
                className
            )}
            {...props}
        >
            <span className="relative flex size-3">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex size-3 rounded-full bg-red-500"></span>
            </span>
            <div className=" ml-2 text-gray-800 dark:text-zinc-200">
                {t("video_info.watching_now", {
                    value: viewers.toLocaleString(),
                })}
            </div>
        </div>
    );
};
