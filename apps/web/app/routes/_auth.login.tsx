import { Form } from "react-router";
import { BrandIcon } from "~/components/BrandIcon";

import type { Route } from "./+types/_auth.login";
import { useTheme } from "remix-themes";
import { useTranslation } from "react-i18next";

export const loader = ({ request }: Route.LoaderArgs) => {
    const error = new URL(request.url).searchParams.get("error");
    const errorMessages: { [key: string]: string } = {
        auth0: "ログインに失敗しました。もう一度お試しください。",
    };

    return { error: error ? errorMessages[error] : null };
};

export default function Login({ loaderData }: Route.ComponentProps) {
    const [theme] = useTheme();
    const { t } = useTranslation();
    return (
        <main className=" flex h-screen">
            <div className=" m-auto p-8 rounded-lg bg-gray-100 dark:bg-zinc-900 w-96">
                <div className=" w-fit mx-auto">
                    <BrandIcon theme={theme ?? "light"} />
                </div>
                {loaderData.error && (
                    <div className=" text-wrap bg-red-200 dark:bg-red-800 text-red-500 text-sm p-2 rounded mt-8">
                        {loaderData.error}
                    </div>
                )}
                <Form action="/auth/auth0" method="post" className="mt-8">
                    <button className=" w-full px-4 py-2 rounded-md bg-linear-to-r from-sky-500 to-blue-600 font-semibold text-white hover:brightness-110 transition duration-200">
                        {t("login_or_signup")}
                    </button>
                </Form>
            </div>
        </main>
    );
}
