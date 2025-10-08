import { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { User } from "@holoyotei/db";
import { sessionStorage } from "~/modules/sessions.server";

export const meta: MetaFunction = ({ data: _data }) => {
    const data = _data as Awaited<ReturnType<typeof loader>>;
    return [
        { title: data.title },
        {
            name: "description",
            content: "箱推し勢ホロリス必見！！24時間ホロ沼に浸かるために作られた配信情報まとめサイト！",
        },
        {
            name: "google-adsense-account",
            content: "ca-pub-9997152992819358",
        },
    ];
};

export async function loader({ request }: LoaderFunctionArgs) {
    // セッション情報を取得
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));
    let user: User | null = null;
    if (session.has("user")) {
        user = session.get("user")!;
    }

    const title = "アカウント設定 | ホロよてい";

    return {
        title,
        user,
    };
}

export default function Settings() {
    const data = useLoaderData<typeof loader>();

    return (
        <div className=" mx-auto max-w-lg">
            <div className=" p-4 bg-sky-100 rounded-lg">
                <div className=" text-sky-500 text-xl font-bold text-950">アカウント設定</div>
            </div>
        </div>
    );
}
