import { forwardRef } from "react";
import clsx from "clsx";

import { useHoloTV } from "~/hooks/useHoloTV";
import { HoloTVNextProgramWidget } from "./HoloTVNextProgramWidget";
import { HoloTVPlayerWidget } from "./HoloTVPlayerWidget";

export interface HoloTVWidgetProps extends React.HTMLAttributes<HTMLDivElement> {}

const isClient = typeof document !== "undefined";

export const HoloTVWidget = forwardRef<HTMLDivElement, HoloTVWidgetProps>(({ className, ...props }, ref) => {
    const { program } = useHoloTV();

    return (
        <div ref={ref} className={clsx("w-full aspect-video lg:rounded-b-2xl overflow-hidden", className)} {...props}>
            {program && program.status === 0 ? (
                <HoloTVNextProgramWidget program={program} />
            ) : isClient ? (
                <HoloTVPlayerWidget />
            ) : (
                <div className=" w-full h-full bg-gray-200 dark:bg-zinc-800"></div>
            )}
        </div>
    );
});
