import { Link } from "react-router";
import { useTranslation } from "react-i18next";
import { BrandIcon } from "~/components/BrandIcon";

/** ページが見つからないとき（404）に表示する画面 */
export const NotFound = () => {
    const { t } = useTranslation();
    return (
        <div className="flex p-4 h-dvh">
            <main className="m-auto w-full max-w-md p-8 rounded-lg bg-gray-100 dark:bg-zinc-900 text-center">
                <div className="w-fit mx-auto">
                    <BrandIcon width={192} />
                </div>
                <div className="mt-6 text-6xl font-bold text-gray-300 dark:text-zinc-700">404</div>
                <h1 className="mt-2 text-lg font-bold">{t("not_found.title")}</h1>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{t("not_found.description")}</p>
                <div className="mt-6 h-1 bg-gray-200 dark:bg-zinc-800 rounded"></div>
                <Link to="/" className="inline-block mt-4 text-blue-500 font-semibold hover:underline">
                    {t("not_found.back_to_top")}
                </Link>
            </main>
        </div>
    );
};
