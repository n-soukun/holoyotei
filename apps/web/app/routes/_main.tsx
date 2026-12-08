import { HomeLayout } from "~/components/layout/HomeLayout";
import { Outlet } from "react-router";

import { Route } from "./+types/_main";
import { getSidebarData } from "~/modules/sidebar.server";
import { sessionStorage } from "~/modules/sessions.server";

export async function loader({ request, context }: Route.LoaderArgs) {
    const cookie = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookie);

    let user = null;
    if (session.has("user")) {
        user = session.get("user")!;
    }

    // サイドバー用データ取得
    return getSidebarData(user?.id ?? null);
}

export default function MainLayout({ loaderData }: Route.ComponentProps) {
    const { myoshiTalentsAsync, recommendedTalentsAsync, totalLiveViewersAsync } = loaderData;
    return (
        <HomeLayout
            sidebarData={{
                myoshiTalents: myoshiTalentsAsync,
                recommendedTalents: recommendedTalentsAsync,
                totalLiveViewers: totalLiveViewersAsync,
            }}
        >
            <Outlet />
        </HomeLayout>
    );
}
