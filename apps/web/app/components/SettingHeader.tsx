import clsx from "clsx";
import { IoChevronBack } from "react-icons/io5";

const colors = {
    default: {
        bg: "from-gray-100/75 to-gray-200/75 dark:from-zinc-900/75 dark:to-zinc-800/75",
        title: "text-gray-600 dark:text-zinc-400",
        description: "text-gray-800 dark:text-zinc-200",
        button: "text-gray-600 hover:bg-gray-200 dark:text-zinc-400 dark:hover:bg-zinc-800",
    },
    blue: {
        bg: "from-blue-50/75 to-blue-100/75 dark:from-blue-950/75 dark:to-blue-900/75",
        title: "text-blue-600 dark:text-blue-400",
        description: "text-blue-800 dark:text-blue-200",
        button: "text-blue-600 hover:bg-blue-100 dark:text-blue-400 dark:hover:bg-blue-900",
    },
    orange: {
        bg: "from-orange-50/75 to-orange-100/75 dark:from-orange-950/75 dark:to-orange-900/75",
        title: "text-orange-600 dark:text-orange-400",
        description: "text-orange-800 dark:text-orange-200",
        button: "text-orange-600 hover:bg-orange-100 dark:text-orange-400 dark:hover:bg-orange-900",
    },
};

export interface SettingHeaderProps {
    title: string;
    description: string;
    color?: keyof typeof colors;
}

export const SettingHeader: React.FC<SettingHeaderProps> = ({ title, description, color = "default" }) => {
    return (
        <div className={clsx("  bg-linear-to-r  lg:rounded-lg lg:mx-4 overflow-hidden", colors[color].bg)}>
            <div className="flex">
                <button
                    className={clsx(
                        "flex items-center p-4 transition-colors duration-100 ease-in-out",
                        colors[color].button
                    )}
                    onClick={() => history.back()}
                >
                    <IoChevronBack className=" inline-block" size={24} />
                </button>
                <div className="p-4">
                    <div className={clsx(" text-lg font-bold", colors[color].title)}>{title}</div>
                    <div className={clsx(" mt-1 text-sm", colors[color].description)}>{description}</div>
                </div>
            </div>
        </div>
    );
};
