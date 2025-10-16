import { Outlet, redirect } from "react-router";

import { sessionStorage } from "~/modules/sessions.server";

import { Route } from "./+types/_main.settings";

export async function loader({ request }: Route.LoaderArgs) {
    const cookie = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookie);

    if (!session.has("user")) {
        throw redirect("/login");
    }
}

export default function SettingsLayout() {
    return <Outlet />;
}
