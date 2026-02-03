import clsx from "clsx";
import React from "react";

export interface SectionTitleProps extends React.ComponentPropsWithoutRef<"div"> {
    icon?: React.ReactNode;
    iconColor?: string;
    bgGradient?: string;
    size?: "md" | "lg";
    open?: boolean;
}

export const SectionTitle = ({
    size = "md",
    icon,
    bgGradient,
    iconColor,
    className,
    open = true,
    children,
    ...props
}: SectionTitleProps) => {
    if (React.isValidElement(icon)) {
        icon = React.cloneElement(icon, {
            // 上書きしたい props を追加
            size: size === "md" ? 20 : 24,
        });
    }

    return (
        <div className={clsx("flex items-center gap-2 overflow-hidden h-8")} {...props}>
            <div className={clsx(iconColor ? iconColor : "text-orange-400")}>{icon}</div>
            {open && (
                <div
                    className={clsx(
                        "grow  text-nowrap bg-linear-to-r text-transparent bg-clip-text font-bold",
                        bgGradient ? bgGradient : " from-orange-400 to-amber-500",
                        size === "md" ? " text-lg" : " text-xl"
                    )}
                >
                    {children}
                </div>
            )}
        </div>
    );
};
