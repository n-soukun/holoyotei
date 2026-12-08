import { HomeLayout } from "~/components/layout/HomeLayout";
import { data, Outlet } from "react-router";

import { Route } from "./+types/_main";
import { getSidebarData } from "~/modules/sidebar.server";
import { getAuth } from "~/modules/accessToken.server";

export async function loader({ request }: Route.LoaderArgs) {
    const { accessToken, headers } = await getAuth(request);

    // サイドバー用データ取得
    return data(getSidebarData(accessToken), { headers });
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
