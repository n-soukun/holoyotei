import type { Route } from "./+types/programs";
import { DataTable as ProgramDataTable } from "../../programs/data-table";
import { columns as programColumns } from "../../programs/columns";
import { TabList } from "./tab-list";

export async function loader({ params }: Route.LoaderArgs) {
  const { findProgramsByTalentId } = await import("~/services/program.server");
  const talentId = Number(params.talentId);

  const programs = await findProgramsByTalentId(talentId);

  return { programs };
}

export const handle = {
  breadcrumb: "タレントのプログラム一覧",
};

export default function TalentPage({
  params,
  loaderData,
}: Route.ComponentProps) {
  return (
    <>
      <TabList talentId={params.talentId} activeTab="programs" />
      <div className="py-8 px-4 ">
        <div className="container mx-auto">
          <h3 className=" font-medium">プログラム一覧</h3>
          <ProgramDataTable
            data={loaderData.programs}
            columns={programColumns}
          />
        </div>
      </div>
    </>
  );
}
