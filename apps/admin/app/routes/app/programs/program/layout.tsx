import { PageHeader } from "~/components/page-header";
import type { Route } from "./+types/layout";
import { data, Outlet, useRouteLoaderData } from "react-router";
import { apiError, requireAdmin } from "~/services/accessToken.server";
import { TabList, type TabListData } from "~/components/tab-list";

export async function loader({ params, request }: Route.LoaderArgs) {
  const { api, session, headers } = await requireAdmin(request);
  const res = await api.programs[":programId"].$get({
    param: { programId: params.programId },
  });
  if (!res.ok) throw await apiError(res, session);
  return data({ program: await res.json() }, { headers });
}

/** 子ページで、このレイアウトが取得したプログラムを使う（同じプログラムを取得し直さない） */
export function useProgram() {
  const loaderData = useRouteLoaderData<typeof loader>("routes/app/programs/program/layout");
  if (!loaderData) throw new Error("useProgram must be used inside the program layout");
  return loaderData.program;
}

export const handle = {
  breadcrumb: "プログラム詳細",
};

const tabs: TabListData = [
  { id: "home", title: "詳細", link: "/app/programs/:programId" },
  {
    id: "colabo-talents",
    title: "コラボタレント一覧",
    link: "/app/programs/:programId/colabo-talents",
  },
];

export default function ProgramPageLayout({
  loaderData,
}: Route.ComponentProps) {
  return (
    <div>
      <PageHeader
        title={loaderData.program.title}
        description={loaderData.program.talent?.nameJp}
        thumbnail={loaderData.program.thumbnail}
        bgUrl={loaderData.program.thumbnail}
      />
      <TabList
        data={tabs.map((tab) => ({
          ...tab,
          link: tab.link.replace(":programId", String(loaderData.program.id)),
        }))}
      />
      <Outlet />
    </div>
  );
}
