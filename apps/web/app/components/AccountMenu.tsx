import { useAtomValue } from "jotai";
import { Trans, useTranslation } from "react-i18next";

import { supportedLagsObject } from "../config/i18n";

import { userAtom } from "~/atoms/user.atom";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuPortal,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "~/components/ui/avatar";
import { useFetcher } from "@remix-run/react";
import { IoEllipsisVertical, IoLanguage, IoLogInOutline, IoLogOutOutline, IoSunnyOutline } from "react-icons/io5";
import clsx from "clsx";
import { useSwitchLocal } from "~/hooks/useSwitchLocal";
import { NotificationPopover } from "./NotificationPopover";
import { Theme, useTheme } from "remix-themes";

export const AccountMenu = () => {
    const { t } = useTranslation();
    const user = useAtomValue(userAtom);
    const { i18n } = useTranslation();
    const fetcher = useFetcher();
    const switchLocal = useSwitchLocal();
    const [theme, setTheme] = useTheme();

    const handleLogin = () => {
        fetcher.submit(new FormData(), { method: "post", action: "/auth/auth0" });
    };

    const handleLogout = () => {
        fetcher.submit(new FormData(), { method: "post", action: "/auth/logout" });
    };

    const handleThemeChange = (theme: string) => {
        if (theme !== Theme.LIGHT && theme !== Theme.DARK) {
            return;
        }
        setTheme(theme);
    };

    const handleLanguageChange = (code: string) => {
        switchLocal(code);
    };

    const settingItems = (
        <>
            {/* <DropdownMenuSub>
        <DropdownMenuSubTrigger className="flex items-center gap-2">
          <IoSunnyOutline />
          テーマ
        </DropdownMenuSubTrigger>
        <DropdownMenuPortal>
          <DropdownMenuSubContent>
            <DropdownMenuRadioGroup
              onValueChange={handleThemeChange}
              value={theme ? theme.toString() : undefined}
            >
              <DropdownMenuRadioItem value={Theme.LIGHT}>
                ライト
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value={Theme.DARK}>
                ダーク
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuSubContent>
        </DropdownMenuPortal>
      </DropdownMenuSub> */}
            <DropdownMenuSub>
                <DropdownMenuSubTrigger className="flex items-center gap-2">
                    <IoLanguage />
                    {t("language")}
                </DropdownMenuSubTrigger>
                <DropdownMenuPortal>
                    <DropdownMenuSubContent>
                        <DropdownMenuRadioGroup onValueChange={handleLanguageChange} value={i18n.resolvedLanguage}>
                            {Object.entries(supportedLagsObject).map(([code, name]) => (
                                <DropdownMenuRadioItem key={code} value={code}>
                                    {name}
                                </DropdownMenuRadioItem>
                            ))}
                        </DropdownMenuRadioGroup>
                    </DropdownMenuSubContent>
                </DropdownMenuPortal>
            </DropdownMenuSub>
        </>
    );

    if (!user) {
        return (
            <div className="flex items-center gap-2">
                <DropdownMenu>
                    <DropdownMenuTrigger>
                        <div className=" p-[10px] rounded-full bg-gray-100 hover:text-orange-500 focus:text-orange-500 transition-colors duration-200">
                            <IoEllipsisVertical />
                        </div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>{settingItems}</DropdownMenuContent>
                </DropdownMenu>
                <button
                    className={clsx(
                        "flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full",
                        " font-semibold text-gray-700 hover:text-blue-500 focus:text-blue-500 transition-colors duration-200",
                        "hover:bg-gray-100 hover:border-sky-400 focus:bg-gray-100 focus:border-sky-400"
                    )}
                    onClick={handleLogin}
                >
                    <IoLogInOutline />
                    <span className=" text-sm">
                        <Trans i18nKey="account_menu.login" />
                    </span>
                </button>
            </div>
        );
    }

    return (
        <div className="flex items-center gap-2">
            <NotificationPopover />
            <DropdownMenu>
                <DropdownMenuTrigger className="ml-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-300 rounded-full">
                    <Avatar className=" w-9 h-9">
                        <AvatarImage src={user.icon ?? ""} />
                        <AvatarFallback>{user.name.slice(0, 1).toUpperCase()}</AvatarFallback>
                    </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuLabel className="flex items-center gap-2">
                        <Avatar className=" w-4 h-4">
                            <AvatarImage src={user.icon ?? ""} />
                            <AvatarFallback>{user.name.slice(0, 1).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        {user.name}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {settingItems}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                        className="flex items-center gap-2 text-red-500 focus:bg-red-50 focus:text-red-500"
                        onClick={handleLogout}
                    >
                        <IoLogOutOutline />
                        <Trans i18nKey="account_menu.logout" />
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
};
