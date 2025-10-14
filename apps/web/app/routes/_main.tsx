import { HomeLayout } from "~/components/layout/HomeLayout";
import { Outlet } from "react-router";
import { useTheme } from "remix-themes";

import { Route } from "./+types/_main";
import { getMyoshiTalents } from "~/services/getMyoshiTalents";
import { getRecommendedTalents } from "~/services/getRecomendedTalents";
import { getTotalLiveViewers } from "~/services/getTotalLiveViewers";
import { sessionStorage } from "~/modules/sessions.server";

export async function loader({ request }: Route.LoaderArgs) {
    const cookie = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookie);

    let user = null;
    if (session.has("user")) {
        user = session.get("user")!;
    }

    // サイドバー用データ取得
    const myoshiTalentsAsync = user?.id ? getMyoshiTalents(user.id) : undefined;
    const recommendedTalentsAsync = user?.id
        ? getRecommendedTalents(
              15 - ((await myoshiTalentsAsync)?.length ?? 0),
              (await myoshiTalentsAsync)?.map((t) => t.id)
          )
        : getRecommendedTalents();

    const totalLiveViewersAsync = getTotalLiveViewers();

    return {
        myoshiTalentsAsync,
        recommendedTalentsAsync,
        totalLiveViewersAsync,
    };
}

export default function MainLayout({ loaderData }: Route.ComponentProps) {
    const { myoshiTalentsAsync, recommendedTalentsAsync, totalLiveViewersAsync } = loaderData;
    const [theme] = useTheme();
    return (
        <HomeLayout
            theme={theme ?? "light"}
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
