import { useTranslation } from "react-i18next";
import { AdmaxAD } from "../../components/AdmaxAD";

export interface FooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export const Footer = ({ className, ...props }: FooterProps) => {
    const { t } = useTranslation();
    return (
        <div className={className} {...props}>
            <div className="flex justify-center">
                <div className="ml-9 flex items-center justify-center w-[300px] h-[250px] bg-slate-100 dark:bg-slate-900">
                    <AdmaxAD admaxId="70bfbb606ae14226207ec3b03674218d" width={300} height={250} type="banner" />
                </div>
            </div>
            <div className=" mt-4 text-center">
                <p className=" text-sm">{t("footer.projectName")}</p>
                <p className=" mt-1 text-xs text-gray-600 dark:text-gray-400">{t("footer.description")}</p>
                <p className="mt-1">
                    <a
                        className=" text-xs text-blue-500 hover:underline"
                        href="https://docs.google.com/forms/d/e/1FAIpQLScVxSyMzS5YlQtw5R9otFkMHMagPuuof9wPRIAoZxdV10zVYA/viewform?usp=header"
                        target="_blank"
                        rel="noreferrer"
                    >
                        {t("footer.contact")}
                    </a>
                </p>
                <p className="mt-2">
                    <small className="text-xs text-gray-600 dark:text-gray-400">&copy; 2025 holoyotei</small>
                </p>
            </div>
        </div>
    );
};
