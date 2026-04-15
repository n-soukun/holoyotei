import { useTranslation } from "react-i18next";
import { cn } from "~/lib/utils";

export interface TotalLiveViewrsWidgetProps extends React.HTMLAttributes<HTMLDivElement> {
    viewers: number;
    open?: boolean;
}

export const TotalLiveViewrsWidget = ({ viewers, className, open = true, ...props }: TotalLiveViewrsWidgetProps) => {
    const { t } = useTranslation();
    return (
        <div
            className={cn(
                " flex items-center rounded-2xl py-4 text-sm font-semibold",
                " text-gray-900 dark:text-zinc-100",
                " transition-all duration-100 ease-in-out  overflow-hidden",
                !open ? " w-[68px] h-12 px-3.5" : " w-64 px-6",
                className
            )}
            {...props}
        >
            <span className={cn("relative flex size-3 shrink-0", !open && "ml-2.5 mr-5")}>
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex size-3 rounded-full bg-red-500"></span>
            </span>
            <div className=" ml-2 text-gray-800 dark:text-zinc-200 text-nowrap">
                {t("video_info.watching_now", {
                    value: viewers.toLocaleString(),
                })}
            </div>
        </div>
    );
};
