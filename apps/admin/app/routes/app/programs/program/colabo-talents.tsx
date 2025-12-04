import type { Route } from "./+types/colabo-talents";
import { DataTable } from "../../talents/data-table";
import { columns } from "../../talents/columns";
import { TabList } from "./tab-list";

export async function loader({ params }: Route.LoaderArgs) {
  const { findProgramById } = await import("~/services/program.server");
  const programId = Number(params.programId);

  const program = await findProgramById(programId);
  if (!program) {
    throw new Response("Not Found", { status: 404 });
  }

  return { colaboTalents: program.colaboTalents };
}

export const handle = {
  breadcrumb: "コラボタレント一覧",
};

export default function ProgramColaboTalentsPage({
  params,
  loaderData,
}: Route.ComponentProps) {
  return (
    <>
      <TabList programId={params.programId} activeTab="colabo-talents" />
      <div className="py-8 px-4 ">
        <div className="container mx-auto">
          <h3 className=" font-medium">コラボタレント一覧</h3>
          <DataTable
            data={loaderData.colaboTalents}
            columns={columns}
          />
        </div>
      </div>
    </>
  );
}
