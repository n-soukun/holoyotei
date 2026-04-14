import { PageHeader } from "~/components/page-header";
import type { Route } from "./+types/layout";
import { Outlet } from "react-router";
import { TabList, type TabListData } from "~/components/tab-list";

export async function loader({ params }: Route.LoaderArgs) {
  const { findProgramById } = await import("~/services/program.server");
  const programId = Number(params.programId);
  const program = await findProgramById(programId);
  if (!program) {
    throw new Response("Not Found", { status: 404 });
  }

  return { program };
}

export const handle = {
  breadcrumb: "プログラム詳細",
};

const data: TabListData = [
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
        data={data.map((tab) => ({
          ...tab,
          link: tab.link.replace(":programId", String(loaderData.program.id)),
        }))}
      />
      <Outlet />
    </div>
  );
}
