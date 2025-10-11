import LogoBlack from "../assets/holoyotei_alpha_black.png";
import LogoWhite from "../assets/holoyotei_alpha_white.png";
import { AdmaxAD } from "./AdmaxAD";
import { AccountMenu } from "./AccountMenu";
import { Link } from "@remix-run/react";
import { useTranslation } from "react-i18next";
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import { IoMenu } from "react-icons/io5";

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
                className=" lg:hidden block mr-2 p-2 rounded-full transition-colors duration-100 hover:bg-slate-200 dark:hover:bg-zinc-700"
                onClick={handleMenuClick}
            >
                <IoMenu size={24} />
            </button>
            <div className="  flex flex-col select-none">
                <div
                    className={clsx(
                        " lg:block hidden",
                        "mb-1 mx-auto text-center text-xs text-gray-600  font-bold tracking-wider",
                        "dark:text-zinc-400"
                    )}
                >
                    {t("catchphrase")}
                </div>
                {/* 36:11 */}
                <Link
                    to={"/"}
                    className=" focus:outline-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-300 rounded"
                >
                    {theme === "light" ? (
                        <img
                            src={LogoBlack}
                            alt="holoyotei"
                            className={"lg:w-[256px] lg:h-[78px] w-[108px] h-[33px]"}
                        />
                    ) : (
                        <img
                            src={LogoWhite}
                            alt="holoyotei"
                            className={"lg:w-[256px] lg:h-[78px] w-[108px] h-[33px]"}
                        />
                    )}
                </Link>
            </div>
            <div className=" grow ml-4 items-center justify-center">
                {pc && (
                    <div className=" m-auto w-[728px] h-[90px] bg-slate-100">
                        <AdmaxAD admaxId="b90492cd6be3f07112d2ee1b8a322cee" width={728} height={90} type="banner" />
                    </div>
                )}
            </div>
            <AccountMenu />
        </header>
    );
};
