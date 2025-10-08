import { Link, useLocation } from "@remix-run/react";
import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { IoNotifications, IoPerson, IoSettings } from "react-icons/io5";
import { SectionTitle } from "~/components/SectionTitle";

const pages = [
  // {
  //   title: "アカウント設定",
  //   path: "/settings/account",
  //   icon: <IoPerson className=" size-5 text-sky-500" />,
  //   class: "hover:shadow-sky-100",
  //   iconClass: "from-sky-100 to-blue-100",
  // },
  {
    title: "settings.notification.setting_name",
    path: "/settings/notification",
    icon: <IoNotifications className=" size-5 text-orange-500" />,
    class: "hover:shadow-orange-100",
    iconClass: "from-orange-100 to-amber-100",
  },
];

export const SettingPageSidebar = () => {
  const { t } = useTranslation();
  const location = useLocation();
  return (
    <div className="w-64 bg-gray-100 p-2 rounded-lg">
      <SectionTitle
        className=" m-1.5"
        icon={<IoSettings />}
        bgGradient="from-gray-500 to-gray-400"
      >
        {t("settings.title")}
      </SectionTitle>
      <nav className="mt-1.5">
        <ul className=" flex flex-col gap-1.5">
          {pages.map((page, i) => (
            <li key={i}>
              <Link
                to={page.path}
                className={clsx(
                  " flex items-center h-[52px] p-1.5 rounded-lg transition-[background-color,_box-shadow] duration-200 hover:bg-white/90 hover:shadow-md",
                  page.class,
                  location.pathname.startsWith(page.path) && "bg-white/90"
                )}
              >
                <div
                  className={clsx(
                    " w-9 h-9 rounded-full bg-gradient-to-br flex items-center justify-center text-white",
                    page.iconClass
                  )}
                >
                  {page.icon}
                </div>
                <div className=" ml-3 text-gray-800 text-base/5 font-medium">
                  {t(page.title)}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};
