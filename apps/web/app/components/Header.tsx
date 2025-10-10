import LogoBlack from "../assets/holoyotei_alpha_black.png";
import LogoWhite from "../assets/holoyotei_alpha_white.png";
import { AdmaxAD } from "./AdmaxAD";
import { AccountMenu } from "./AccountMenu";
import { Link } from "@remix-run/react";
import { useTranslation } from "react-i18next";
import clsx from "clsx";

export interface HeaderProps extends React.HTMLAttributes<HTMLDivElement> {
    theme: "light" | "dark";
}

export const Header = ({ className, theme, ...props }: HeaderProps) => {
    const { t } = useTranslation();
    return (
        <header className={clsx("flex items-center", className)} {...props}>
            <div className="  flex flex-col select-none w-64">
                <div
                    className={clsx(
                        "mb-1 mx-auto text-center text-xs text-gray-600  font-bold tracking-wider",
                        "dark:text-gray-400"
                    )}
                >
                    {t("catchphrase")}
                </div>
                {/* 36:11 */}
                <Link
                    to={"/"}
                    className=" focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-300 rounded"
                >
                    {theme === "light" ? (
                        <img src={LogoBlack} alt="holoyotei" width="256px" height="78px" />
                    ) : (
                        <img src={LogoWhite} alt="holoyotei" width="256px" height="78px" />
                    )}
                </Link>
            </div>
            <div className=" flex-grow ml-4 flex items-center justify-center">
                <div className=" m-auto w-[728px] h-[90px] bg-slate-100">
                    <AdmaxAD admaxId="b90492cd6be3f07112d2ee1b8a322cee" width={728} height={90} type="banner" />
                </div>
            </div>
            <AccountMenu />
        </header>
    );
};
