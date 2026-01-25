import { forwardRef } from "react";
import clsx from "clsx";

import { useHoloTV } from "~/hooks/useHoloTV";
import { HoloTVNextProgramWidget } from "./HoloTVNextProgramWidget";
import { HoloTVPlayerWidget } from "./HoloTVPlayerWidget";

export interface HoloTVWidgetProps extends React.HTMLAttributes<HTMLDivElement> {}

const isClient = typeof document !== "undefined";

export const HoloTVWidget = forwardRef<HTMLDivElement, HoloTVWidgetProps>(({ className, ...props }, ref) => {
    const { program } = useHoloTV();

    if (!isClient) {
        <div
            ref={ref}
            className={clsx("w-full aspect-video lg:rounded-b-2xl overflow-hidden", className)}
            {...props}
        ></div>;
    }

    return (
        <div ref={ref} className={clsx("w-full aspect-video lg:rounded-b-2xl overflow-hidden", className)} {...props}>
            {program && program.status === 0 ? <HoloTVNextProgramWidget program={program} /> : <HoloTVPlayerWidget />}
        </div>
    );
});
