import React, { Suspense } from "react";
import { useRevalidator, Await } from "react-router";

import { DummyMyoshiList, MyoshiList, MyoshiListSkeleton } from "./MyoshiList";
import { TalentList, TalentListSkeleton } from "./TalentList";
import { TotalLiveViewrsWidget } from "./TotalLiveViewrsWidget";
import { TalentData } from "./TalentItem";
import { clsx } from "clsx";
import { useBreakpoint } from "~/hooks/useBreakpoint";
import { cn } from "~/lib/utils";
import { Separator } from "../ui/separator";

interface HomeSideBarProps {
    open: boolean;
    onClose: () => void;
    myoshi: Promise<TalentData[]> | undefined;
    recomended: Promise<TalentData[]>;
    totalViewers: Promise<number>;
    size?: "short" | "full";
}

export const HomeSideBar: React.FC<HomeSideBarProps> = ({
    open: _open,
    size: _size,
    onClose,
    myoshi,
    recomended,
    totalViewers,
}) => {
    const revalidator = useRevalidator();

    const { lg } = useBreakpoint();

    let compoOpen = lg ? _size === "full" : true;
    let open = lg ? false : _open;

    const handleCloseMenu = () => {
        onClose();
    };

    return (
        <>
            <div
                className={cn(
                    "w-fit lg:h-auto lg:overflow-visible lg:top-0 lg:relative",
                    "w-0 h-[calc(100dvh_-_56px)] top-[56px] left-0 fixed",
                    open
                        ? " overflow-y-scroll w-full pointer-events-auto"
                        : "lg:pointer-events-auto pointer-events-none"
                )}
                onClick={handleCloseMenu}
            >
                <div
                    className={clsx(
                        "lg:translate-x-0 lg:transition-none bg-background dark:bg-background",
                        " w-fit transition-transform duration-100 ease-in-out",
                        !open && "translate-x-[-272px]"
                    )}
                    onClick={(e) => {
                        e.stopPropagation();
                    }}
                >
                    <div
                        className={clsx(
                            " transition-[width] duration-100 ease-in-out",
                            compoOpen ? "w-64" : "w-[68px]"
                        )}
                    >
                        {myoshi ? (
                            <Suspense fallback={<MyoshiListSkeleton />}>
                                <Await resolve={myoshi}>
                                    {(data) => (
                                        <MyoshiList
                                            open={compoOpen}
                                            talents={data}
                                            onChange={() => revalidator.revalidate()}
                                        />
                                    )}
                                </Await>
                            </Suspense>
                        ) : (
                            <DummyMyoshiList open={compoOpen} />
                        )}
                        <div className=" pr-2">
                            <Separator />
                        </div>
                        <Suspense fallback={<TalentListSkeleton />}>
                            <Await resolve={recomended}>
                                {(data) => <TalentList talents={data} open={compoOpen} />}
                            </Await>
                        </Suspense>
                        <div className=" pr-2">
                            <Separator />
                        </div>
                        <Suspense
                            fallback={
                                <div className=" h-12 bg-gray-100 dark:bg-gray-900 rounded-lg animate-pulse"></div>
                            }
                        >
                            <Await resolve={totalViewers}>
                                {(data) => <TotalLiveViewrsWidget viewers={data} open={compoOpen} />}
                            </Await>
                        </Suspense>
                    </div>
                </div>
            </div>
        </>
    );
};

interface HomeSideBarSkeletonProps {
    login?: boolean;
}

export const HomeSideBarSkeleton: React.FC<HomeSideBarSkeletonProps> = ({ login }) => {
    return (
        <div className="row-span-2 w-64">
            {login ? <MyoshiListSkeleton className="mb-4" /> : <DummyMyoshiList className="mb-4" />}
            <TalentListSkeleton />
            <div className=" h-12 bg-gray-100 dark:bg-gray-900 rounded-lg animate-pulse"></div>
        </div>
    );
};
