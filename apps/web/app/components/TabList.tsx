import { clsx } from "clsx";

interface TabItemProps {
    title: string;
    isActive: boolean;
    onClick: (e: React.MouseEvent) => void;
}

const TabItem: React.FC<TabItemProps> = ({ title, isActive, onClick }) => {
    return (
        <button
            className={clsx(
                " rounded-md text-sm font-medium px-2 py-1.5",
                isActive
                    ? " bg-gray-800 dark:bg-zinc-200 text-gray-50 dark:text-zinc-950"
                    : "bg-gray-200 dark:bg-zinc-800"
            )}
            onClick={onClick}
        >
            {title}
        </button>
    );
};

export interface TabListProps {
    tabs: { title: string; key: string }[];
    activeTabKey: string;
    onTabClick: (key: string) => void;
    className?: string;
}

export const TabList: React.FC<TabListProps> = ({ tabs, activeTabKey, onTabClick, className = "" }) => {
    return (
        <div className={clsx(" flex gap-2", className)}>
            {tabs.map((tab) => (
                <TabItem
                    key={tab.key}
                    title={tab.title}
                    isActive={tab.key === activeTabKey}
                    onClick={() => onTabClick(tab.key)}
                />
            ))}
        </div>
    );
};

export const TabListSkeleton: React.FC<{ className?: string; length: number }> = ({ className = "", length }) => {
    return (
        <div className={clsx(" flex gap-2", className)}>
            {Array.from({ length }).map((_, index) => (
                <div key={index} className=" w-20 h-8 bg-gray-300 dark:bg-zinc-700 rounded-md animate-pulse"></div>
            ))}
        </div>
    );
};
