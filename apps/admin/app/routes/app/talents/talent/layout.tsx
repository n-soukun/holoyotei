import { PageHeader } from "~/components/page-header";
import type { Route } from "./+types/layout";
import { data, Outlet, useRouteLoaderData } from "react-router";
import { apiError, requireAdmin } from "~/services/accessToken.server";
import type { TabListData } from "~/components/tab-list";
import { TabList } from "~/components/tab-list";

export async function loader({ params, request }: Route.LoaderArgs) {
  const { api, session, headers } = await requireAdmin(request);
  const res = await api.talents[":talentId"].$get({ param: { talentId: params.talentId } });
  if (!res.ok) throw await apiError(res, session);
  return data({ talent: await res.json() }, { headers });
}

/** 子ページで、このレイアウトが取得したタレントを使う（同じタレントを取得し直さない） */
export function useTalent() {
  const loaderData = useRouteLoaderData<typeof loader>("routes/app/talents/talent/layout");
  if (!loaderData) throw new Error("useTalent must be used inside the talent layout");
  return loaderData.talent;
}

export const handle = {
  breadcrumb: "タレント詳細",
};

const tabs: TabListData = [
  { id: "home", title: "詳細", link: "/app/talents/:talentId" },
  {
    id: "programs",
    title: "プログラム一覧",
    link: "/app/talents/:talentId/programs",
  },
  {
    id: "colabo-programs",
    title: "コラボプログラム一覧",
    link: "/app/talents/:talentId/colabo-programs",
  },
  {
    id: "channels",
    title: "チャンネル一覧",
    link: "/app/talents/:talentId/channels",
  },
];

export default function TalentPageLayout({ loaderData }: Route.ComponentProps) {
  return (
    <div>
      <PageHeader
        title={loaderData.talent.nameJp}
        description={loaderData.talent.nameEn}
        iconUrl={loaderData.talent.icon}
        bgUrl={loaderData.talent.banner ?? undefined}
      />
      <TabList
        data={tabs.map((tab) => ({
          ...tab,
          link: tab.link.replace(":talentId", String(loaderData.talent.id)),
        }))}
      />
      <Outlet />
    </div>
  );
}
