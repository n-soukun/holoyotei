import { clsx } from "clsx";
import { Header } from "../Header";
import { Suspense, useEffect, useState } from "react";
import { Await } from "@remix-run/react";
import { HomeSideBar, HomeSideBarSkeleton } from "../HomeSideBar";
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
        <main className={clsx(" max-w-[1440px] mx-auto p-4", className)} {...props}>
            <Header className=" mb-4" theme={theme ?? "dark"} onMenuClick={handleMenuClick} />
            <div className=" flex gap-4">
                <div
                    className={clsx(
                        open ? " overflow-y-auto w-full" : " lg:w-fit w-0",
                        pc ? "relative p-0 h-auto overflow-visible" : "fixed block top-0 left-0 h-screen z-20"
                    )}
                    onClick={handleCloseMenu}
                >
                    <div
                        className={clsx(
                            "lg:translate-0 bg-background w-fit transition-transform duration-100 ease-in-out",
                            open ? "" : "translate-x-[-272px]"
                        )}
                        onClick={(e) => {
                            e.stopPropagation();
                        }}
                    >
                        <Suspense fallback={<HomeSideBarSkeleton login={true} />}>
                            <Await
                                resolve={Promise.all([
                                    sidebarData.myoshiTalents,
                                    sidebarData.recommendedTalents,
                                    sidebarData.totalLiveViewers,
                                ])}
                            >
                                {([myoshi, recomended, totalViewers]) => (
                                    <HomeSideBar myoshi={myoshi} recomended={recomended} totalViewers={totalViewers} />
                                )}
                            </Await>
                        </Suspense>
                    </div>
                </div>
                <div
                    className={clsx(
                        " lg:hidden block absolute top-0 left-0 w-full h-full  z-10 transition-colors duration-100 ease-in-out",
                        open ? "bg-black/50 pointer-events-auto" : "bg-black/0 pointer-events-none"
                    )}
                ></div>
                {children}
            </div>
        </main>
    );
};
