import clsx from "clsx";
import React from "react";

export interface SectionTitleProps extends React.ComponentPropsWithoutRef<"div"> {
    icon?: React.ReactNode;
    bgGradient?: string;
    size?: "md" | "lg";
    open?: boolean;
}

export const SectionTitle = ({
    size = "md",
    icon,
    bgGradient,
    className,
    open = true,
    children,
    ...props
}: SectionTitleProps) => {
    if (React.isValidElement(icon)) {
        icon = React.cloneElement(icon, {
            // 上書きしたい props を追加
            size: size === "md" ? 16 : 24,
        });
    }

    return (
        <div
            className={clsx(
                " flex items-center bg-linear-to-r rounded-lg text-white overflow-hidden",
                "transition[width] duration-100 ease-in-out",
                !open && " w-8 h-8",
                className,
                bgGradient ? bgGradient : "from-orange-400 to-amber-500"
            )}
            {...props}
        >
            <div className={clsx(" bg-white/25  text-white/95 p-2")}>{icon}</div>
            <div
                className={clsx(
                    " grow mx-2 p-1 text-base font-bold tracking-wide text-nowrap",
                    size === "md" ? "text-base" : " text-lg"
                )}
            >
                {children}
            </div>
        </div>
    );
};
