import { clsx } from "clsx";
import { Header } from "../Header";
import { useEffect, useState } from "react";
import { HomeSideBar } from "../HomeSideBar";
import { TalentData } from "../../routes/_index/TalentItem";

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

    const handleMenuClick = () => {
        setOpen(!open);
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
        <main className={clsx(" max-w-[1440px] mx-auto", className)} {...props}>
            <Header theme={theme ?? "dark"} onMenuClick={handleMenuClick} />
            <div className={clsx("flex gap-4 px-4 lg:pt-0 py-4")}>
                <HomeSideBar
                    open={open}
                    onClose={handleCloseMenu}
                    myoshi={sidebarData.myoshiTalents}
                    recomended={sidebarData.recommendedTalents}
                    totalViewers={sidebarData.totalLiveViewers}
                />
                {children}
            </div>
        </main>
    );
};
