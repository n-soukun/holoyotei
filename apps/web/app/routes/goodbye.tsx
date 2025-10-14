import { BrandIcon } from "~/components/BrandIcon";
import type { Route } from "./+types/goodbye";
import { useTheme } from "remix-themes";
import { Link } from "react-router";

export default function Login({}: Route.ComponentProps) {
    const [theme] = useTheme();
    return (
        <div className="flex  p-4 h-dvh">
            <div className=" m-auto p-8 rounded-lg bg-gray-100 dark:bg-zinc-900">
                <div className=" w-fit mx-auto">
                    <BrandIcon theme={theme ?? "light"} />
                </div>
                <div className=" mt-4 text-center text-lg">ご利用いただきありがとうございました</div>
                <div className=" mt-4 h-1 bg-gray-200 dark:bg-zinc-800 rounded"></div>
                <div className=" text-center mt-4">
                    <Link to="/">
                        <button className="text-blue-500 font-semibold hover:underline">トップへ戻る</button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
