import React from "react";
import { useRevalidator } from "@remix-run/react";

import { DummyMyoshiList, MyoshiList, MyoshiListSkeleton } from "../routes/_index/MyoshiList";
import { TalentList, TalentListSkeleton } from "../routes/_index/TalentList";
import { TotalLiveViewrsWidget } from "../routes/_index/TotalLiveViewrsWidget";
import { TalentData } from "../routes/_index/TalentItem";

interface HomeSideBarProps {
    myoshi: TalentData[] | undefined;
    recomended: TalentData[];
    totalViewers: number;
}

export const HomeSideBar: React.FC<HomeSideBarProps> = ({ myoshi, recomended, totalViewers }) => {
    const revalidator = useRevalidator();
    return (
        <div className="row-span-2 w-64">
            {myoshi ? (
                <MyoshiList className=" mb-4" talents={myoshi} onChange={() => revalidator.revalidate()} />
            ) : (
                <DummyMyoshiList className="mb-4" />
            )}
            <TalentList talents={recomended} />
            <TotalLiveViewrsWidget viewers={totalViewers} className="mt-4" />
        </div>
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
