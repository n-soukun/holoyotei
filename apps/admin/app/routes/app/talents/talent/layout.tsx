import { PageHeader } from "~/components/page-header";
import type { Route } from "./+types/layout";
import { Outlet } from "react-router";
import type { TabListData } from "~/components/tab-list";
import { TabList } from "~/components/tab-list";

export async function loader({ params }: Route.LoaderArgs) {
  const { findTalentById } = await import("~/services/talents.server");
  const talentId = Number(params.talentId);
  const talent = await findTalentById(talentId);
  if (!talent) {
    throw new Response("Not Found", { status: 404 });
  }

  return { talent };
}

export const handle = {
  breadcrumb: "タレント詳細",
};

const data: TabListData = [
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
        data={data.map((tab) => ({
          ...tab,
          link: tab.link.replace(":talentId", String(loaderData.talent.id)),
        }))}
      />
      <Outlet />
    </div>
  );
}
