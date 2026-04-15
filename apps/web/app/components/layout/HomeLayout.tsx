import { Header } from "../Header";
import { useEffect, useState } from "react";
import { HomeSideBar } from "../HomeSideBar";
import { TalentData } from "../HomeSideBar/TalentItem";
import { useBreakpoint } from "~/hooks/useBreakpoint";
import { useAtom } from "jotai";
import { sidebarTypeAtom } from "~/atoms/layout.atom";
import { ScrollArea } from "~/components/ui/scroll-area";
import { cn } from "~/lib/utils";
import { useNonce } from "~/hooks/useNonce";

export interface HomeLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
    sidebarData: {
        myoshiTalents: Promise<TalentData[]> | undefined;
        recommendedTalents: Promise<TalentData[]>;
        totalLiveViewers: Promise<number>;
    };
}

export const HomeLayout = ({ children, className, sidebarData, ...props }: HomeLayoutProps) => {
    const nonce = useNonce();
    const [open, setOpen] = useState(false);
    const [size, setSize] = useAtom(sidebarTypeAtom);

    const { lg } = useBreakpoint();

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
        <main className={cn(" w-full mx-auto", className)} {...props}>
            <div className=" fixed top-0 left-0 w-full z-40">
                <Header onMenuClick={handleMenuClick} />
            </div>
            <div
                className={cn(
                    " fixed top-[72px] left-0 h-[calc(100dvh-72px)] z-20",
                    size === "full" ? "w-64" : "w-[68px]"
                )}
                onClick={handleCloseMenu}
            >
                <ScrollArea className={cn("w-full h-full ")} nonce={nonce}>
                    <HomeSideBar
                        size={size}
                        open={open}
                        onClose={handleCloseMenu}
                        myoshi={sidebarData.myoshiTalents}
                        recomended={sidebarData.recommendedTalents}
                        totalViewers={sidebarData.totalLiveViewers}
                    />
                </ScrollArea>
            </div>
            <div className={cn("lg:px-4", lg ? "mt-[72px]" : "mt-14", lg ? (size === "full" ? "ml-64" : "ml-17") : "")}>
                {children}
            </div>
            <div
                className={cn(
                    lg
                        ? " hidden"
                        : "block fixed top-0 left-0 w-full h-dvh  z-10 transition-colors duration-100 ease-in-out",
                    open && !lg && "bg-black/50 pointer-events-auto",
                    !open && !lg && "bg-black/0 pointer-events-none"
                )}
            ></div>
        </main>
    );
};
