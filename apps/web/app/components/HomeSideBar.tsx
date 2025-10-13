import React, { Suspense, useEffect, useRef, useState } from "react";
import { useRevalidator, Await } from "react-router";

import { DummyMyoshiList, MyoshiList, MyoshiListSkeleton } from "../routes/_index/MyoshiList";
import { TalentList, TalentListSkeleton } from "../routes/_index/TalentList";
import { TotalLiveViewrsWidget } from "../routes/_index/TotalLiveViewrsWidget";
import { TalentData } from "../routes/_index/TalentItem";
import { clsx } from "clsx";
import { useBreakpoint } from "~/hooks/useBreakpoint";

interface HomeSideBarProps {
    open: boolean;
    onClose: () => void;
    myoshi: Promise<TalentData[]> | undefined;
    recomended: Promise<TalentData[]>;
    totalViewers: Promise<number>;
}

export const HomeSideBar: React.FC<HomeSideBarProps> = ({ open, onClose, myoshi, recomended, totalViewers }) => {
    const revalidator = useRevalidator();

    const { lg } = useBreakpoint();

    const handleCloseMenu = () => {
        onClose();
    };

    return (
        <>
            <div
                className={clsx(
                    "w-fit lg:h-auto lg:overflow-visible lg:top-0 lg:relative",
                    "w-0 h-[calc(100dvh_-_56px)] top-[56px] left-0 z-20 fixed ",
                    open
                        ? " overflow-y-scroll w-full pointer-events-auto"
                        : "lg:pointer-events-auto pointer-events-none"
                )}
                onClick={handleCloseMenu}
            >
                <div
                    className={clsx(
                        "lg:translate-x-0 lg:transition-none",
                        " w-fit bg-background transition-transform duration-100 ease-in-out",
                        !lg && "p-2 ",
                        !open && "translate-x-[-272px]"
                    )}
                    onClick={(e) => {
                        e.stopPropagation();
                    }}
                >
                    <div className="w-64">
                        {myoshi ? (
                            <Suspense fallback={<MyoshiListSkeleton className="mb-4" />}>
                                <Await resolve={myoshi}>
                                    {(data) => (
                                        <MyoshiList
                                            className=" mb-4"
                                            talents={data}
                                            onChange={() => revalidator.revalidate()}
                                        />
                                    )}
                                </Await>
                            </Suspense>
                        ) : (
                            <DummyMyoshiList className="mb-4" />
                        )}
                        <Suspense fallback={<TalentListSkeleton />}>
                            <Await resolve={recomended}>{(data) => <TalentList talents={data} />}</Await>
                        </Suspense>
                        <Suspense
                            fallback={
                                <div className=" h-12 bg-gray-100 dark:bg-gray-900 rounded-lg animate-pulse"></div>
                            }
                        >
                            <Await resolve={totalViewers}>
                                {(data) => <TotalLiveViewrsWidget viewers={data} className="mt-4" />}
                            </Await>
                        </Suspense>
                    </div>
                </div>
            </div>
            <div
                className={clsx(
                    lg
                        ? " hidden"
                        : "block fixed top-0 left-0 w-full h-dvh  z-10 transition-colors duration-100 ease-in-out",
                    open && !lg && "bg-black/50 pointer-events-auto",
                    !open && !lg && "bg-black/0 pointer-events-none"
                )}
            ></div>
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
