import type { Route } from "./+types/colabo-programs";
import { DataTable as ProgramDataTable } from "../../programs/data-table";
import { columns as programColumns } from "../../programs/columns";
import { TabList } from "./tab-list";

export async function loader({ params }: Route.LoaderArgs) {
  const { findColabooProgramsByTalentId } = await import(
    "~/services/program.server"
  );
  const talentId = Number(params.talentId);

  const colabooPrograms = await findColabooProgramsByTalentId(talentId);

  return { colabooPrograms };
}

export const handle = {
  breadcrumb: "タレントのコラボプログラム一覧",
};

export default function TalentPage({
  params,
  loaderData,
}: Route.ComponentProps) {
  return (
    <>
      <TabList talentId={params.talentId} activeTab="colabo-programs" />
      <div className="py-8 px-4 ">
        <div className="container mx-auto">
          <h3 className=" font-medium">コラボプログラム一覧</h3>
          <ProgramDataTable
            data={loaderData.colabooPrograms}
            columns={programColumns}
          />
        </div>
      </div>
    </>
  );
}
