import { Form } from "react-router";
import { BrandIcon } from "~/components/BrandIcon";

import type { Route } from "./+types/login";

export const loader = ({ request }: Route.LoaderArgs) => {
    const error = new URL(request.url).searchParams.get("error");
    const errorMessages: { [key: string]: string } = {
        auth0: "ログインに失敗しました。もう一度お試しください。",
    };

    return { error: error ? errorMessages[error] : null };
};

export default function Login({ loaderData }: Route.ComponentProps) {
    return (
        <main className=" flex h-screen">
            <div className=" m-auto p-8 rounded-lg bg-gray-100 w-96">
                <div className=" w-fit mx-auto">
                    <BrandIcon />
                </div>
                {loaderData.error && (
                    <div className=" text-wrap bg-red-200 text-red-500 text-sm p-2 rounded mt-8">
                        {loaderData.error}
                    </div>
                )}
                <Form action="/auth/auth0" method="post" className="mt-8">
                    <button className=" w-full px-4 py-2 rounded-md bg-linear-to-r from-sky-500 to-blue-600 font-semibold text-white hover:brightness-110 transition duration-200">
                        ログイン
                    </button>
                </Form>
                <div className=" mt-4 h-1 bg-gray-200 rounded"></div>
                <Form action="/auth/auth0?screen_hint=signup" method="post" className=" mt-4 text-sm text-center">
                    <span className=" text-gray-700 mr-1">初めてですか？</span>
                    <button className="text-blue-500 font-semibold hover:underline">登録</button>
                </Form>
            </div>
        </main>
    );
}
