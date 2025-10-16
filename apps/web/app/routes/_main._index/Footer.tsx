import { useTranslation } from "react-i18next";
import { AdmaxAD } from "../../components/AdmaxAD";

export interface FooterProps extends React.HTMLAttributes<HTMLDivElement> {
    nonce: string;
}

export const Footer = ({ nonce, className, ...props }: FooterProps) => {
    const { t } = useTranslation();
    return (
        <div className={className} {...props}>
            <div className="flex justify-center">
                <div className="flex items-center justify-center w-[300px] h-[250px] bg-slate-100 dark:bg-slate-900">
                    <AdmaxAD
                        nonce={nonce}
                        admaxId="70bfbb606ae14226207ec3b03674218d"
                        width={300}
                        height={250}
                        type="banner"
                    />
                </div>
            </div>
            <div className=" mt-4 text-center">
                <p className=" text-sm">{t("footer.projectName")}</p>
                <p className=" mt-2 text-xs text-gray-600 dark:text-zinc-400">{t("footer.description")}</p>
                {/* https://project.holoyotei.net/privacy-policy */}
                <p className="mt-4 inline-flex gap-2">
                    <a
                        className=" text-xs text-blue-500 hover:underline"
                        href="https://project.holoyotei.net/terms"
                        target="_blank"
                        rel="noreferrer"
                    >
                        {t("footer.terms")}
                    </a>
                    <a
                        className=" text-xs text-blue-500 hover:underline"
                        href="https://project.holoyotei.net/privacy-policy"
                        target="_blank"
                        rel="noreferrer"
                    >
                        {t("footer.privacy_policy")}
                    </a>
                    <a
                        className=" text-xs text-blue-500 hover:underline"
                        href="https://docs.google.com/forms/d/e/1FAIpQLSepx3T0mNYAWMsO_fRZFS-Ceom6-uBUdYG5qiOxUdFrVjxHFw/viewform?usp=header"
                        target="_blank"
                        rel="noreferrer"
                    >
                        {t("footer.contact")}
                    </a>
                </p>
                <p className="mt-2">
                    <small className="text-xs text-gray-600 dark:text-zinc-400">&copy; 2025 holoyotei</small>
                </p>
            </div>
        </div>
    );
};
