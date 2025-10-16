import { clsx } from "clsx";
import { Header } from "../Header";
import { useEffect, useState } from "react";
import { HomeSideBar } from "../HomeSideBar";
import { TalentData } from "../HomeSideBar/TalentItem";
import { useBreakpoint } from "~/hooks/useBreakpoint";

export interface HomeLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
    theme?: "light" | "dark";
    sidebarData: {
        myoshiTalents: Promise<TalentData[]> | undefined;
        recommendedTalents: Promise<TalentData[]>;
        totalLiveViewers: Promise<number>;
    };
}

export const HomeLayout = ({ children, className, theme, sidebarData, ...props }: HomeLayoutProps) => {
    const [open, setOpen] = useState(false);
    const [size, setSize] = useState<"short" | "full">("full");

    const { lg, xl, cxl } = useBreakpoint();

    const handleMenuClick = () => {
        if (lg) {
            setSize(size === "full" ? "short" : "full");
        } else {
            setOpen(!open);
        }
    };

    const handleCloseMenu = () => {
        setOpen(false);
    };

    useEffect(() => {
        if (open) {
            document.body.classList.add("overflow-hidden");
        } else {
            document.body.classList.remove("overflow-hidden");
        }
        return () => document.body.classList.remove("overflow-hidden");
    }, [open]);
    return (
        <main className={clsx(" cxl:w-[1440px] w-full mx-auto", className)} {...props}>
            <Header theme={theme ?? "dark"} onMenuClick={handleMenuClick} />
            <div className={clsx("flex lg:px-4")}>
                <div className=" lg:mr-4">
                    <HomeSideBar
                        size={size}
                        open={open}
                        onClose={handleCloseMenu}
                        myoshi={sidebarData.myoshiTalents}
                        recomended={sidebarData.recommendedTalents}
                        totalViewers={sidebarData.totalLiveViewers}
                    />
                </div>
                {children}
            </div>
        </main>
    );
};
