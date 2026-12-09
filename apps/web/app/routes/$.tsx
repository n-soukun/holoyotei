import { data } from "react-router";
import { NotFound } from "~/components/NotFound";
import { getInstance } from "~/middlewares/i18next";
import type { Route } from "./+types/$";

// どのルートにも一致しない URL を受け、404 のページを表示する

export const meta = ({ loaderData }: Route.MetaArgs) => [
    { title: loaderData?.title },
    { name: "robots", content: "noindex" },
];

export function loader({ context }: Route.LoaderArgs) {
    const t = getInstance(context).t;
    return data({ title: `${t("not_found.title")} | ${t("title")}` }, { status: 404 });
}

export default function NotFoundRoute() {
    return <NotFound />;
}
