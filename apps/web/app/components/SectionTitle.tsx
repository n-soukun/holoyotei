import clsx from "clsx";

export interface SectionTitleProps extends React.ComponentPropsWithoutRef<"div"> {
    icon?: React.ReactNode;
    bgGradient?: string;
}

export const SectionTitle = ({ icon, bgGradient, className, children, ...props }: SectionTitleProps) => {
    return (
        <div
            className={clsx(
                " flex items-center bg-gradient-to-r rounded-lg text-white overflow-hidden",
                className,
                bgGradient ? bgGradient : "from-orange-400 to-amber-500"
            )}
            {...props}
        >
            <div className=" bg-white/25 p-2 text-white/95">{icon}</div>
            <div className=" flex-grow mx-2 p-1 text-base font-bold tracking-wide">{children}</div>
        </div>
    );
    // return (
    //   <div
    //     className={clsx(" relative rounded-md overflow-hidden", className)}
    //     {...props}
    //   >
    //     <div
    //       className={clsx(
    //         " flex px-4 py-2 text-xl bg-gradient-to-r text-white font-['Mochiy_Pop_P_One'] tracking-wide shadow-md",
    //         bgGradient
    //       )}
    //     >
    //       {title}
    //     </div>
    //     <div className=" absolute top-1/2 -translate-y-1/2 right-2 rotate-3 text-white/50">
    //       {icon}
    //     </div>
    //   </div>
    // );
};
