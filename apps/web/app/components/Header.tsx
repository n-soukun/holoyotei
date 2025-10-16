import LogoBlack from "../assets/holoyotei_alpha_black.png";
import LogoWhite from "../assets/holoyotei_alpha_white.png";
import { AdmaxAD } from "./AdmaxAD";
import { AccountMenu } from "./AccountMenu";
import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { IoMenu } from "react-icons/io5";
import { BrandIcon } from "./BrandIcon";

export interface HeaderProps extends React.HTMLAttributes<HTMLDivElement> {
    theme: "light" | "dark";
    onMenuClick?: () => void;
}

export const Header = ({ className, theme, onMenuClick, ...props }: HeaderProps) => {
    const { t } = useTranslation();
    const [pc, setPc] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1280) {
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
        if (onMenuClick) {
            onMenuClick();
        }
    };

    return (
        <header
            className={clsx(
                "flex items-center px-4 lg:py-4 py-2 lg:relative sticky lg:shadow-none shadow-md top-0 z-30 bg-background",
                className
            )}
            {...props}
        >
            <button
                className=" block mr-2 p-2 rounded-full transition-colors duration-100 hover:bg-slate-200 dark:hover:bg-zinc-700"
                onClick={handleMenuClick}
            >
                <IoMenu size={24} />
            </button>
            <div className="  flex flex-col select-none">
                {/* 36:11 */}
                <Link
                    to={"/"}
                    className=" focus:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-300 rounded"
                >
                    <BrandIcon height={pc ? 42 : 32} theme={theme} />
                </Link>
            </div>
            <div className=" grow ml-4 items-center justify-center"></div>
            <AccountMenu />
        </header>
    );
};
