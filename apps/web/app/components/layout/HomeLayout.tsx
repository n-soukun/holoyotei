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

    const [pc, setPc] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setPc(true);
            } else {
                setPc(false);
            }
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const handleMenuClick = () => {
        setOpen(!open);
    };

    const handleCloseMenu = () => {
        setOpen(false);
    };

    const lg = (className: string) =>
        className
            .split(" ")
            .map((c) => "lg:" + c)
            .join(" ");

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
            <div className={clsx("flex gap-4 px-4", pc ? "pb-4" : "py-4")}>
                <HomeSideBar
                    pc={pc}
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
