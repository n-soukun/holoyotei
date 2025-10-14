import { useTranslation } from "react-i18next";
import { Route } from "./+types/_main.settings._index";
import { IoChevronForward, IoNotifications, IoPerson } from "react-icons/io5";
import { Link } from "react-router";
import { SettingHeader } from "~/components/SettingHeader";

const SettingList = [
    {
        titleKey: "settings.account.setting_name",
        descriptionKey: "settings.account.setting_description",
        icon: <IoPerson size={24} className=" text-blue-500" />,
        link: "/settings/account",
    },
    {
        titleKey: "settings.notification.setting_name",
        descriptionKey: "settings.notification.setting_description",
        icon: <IoNotifications size={24} className=" text-orange-500" />,
        link: "/settings/notification",
    },
];

interface SettingItemProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    link: string;
}

const SettingItem: React.FC<SettingItemProps> = ({ title, description, icon, link }) => {
    return (
        <Link to={link}>
            <div className=" flex items-center bg-card border border-border rounded-lg p-4">
                {icon}
                <div className="ml-4 grow">
                    <div>{title}</div>
                    <div className=" mt-1 text-sm text-muted-foreground">{description}</div>
                </div>
                <IoChevronForward size={24} />
            </div>
        </Link>
    );
};

export default function Settings({ loaderData }: Route.ComponentProps) {
    const { t } = useTranslation();
    return (
        <div className=" w-full">
            <SettingHeader title={t("settings.title")} description={t("settings.description")} color="default" />
            <div className=" px-4 mt-8  mx-auto max-w-lg flex flex-col gap-4 ">
                {SettingList.map((item) => (
                    <SettingItem
                        key={item.link}
                        title={t(item.titleKey)}
                        description={t(item.descriptionKey)}
                        icon={item.icon}
                        link={item.link}
                    />
                ))}
            </div>
        </div>
    );
}
