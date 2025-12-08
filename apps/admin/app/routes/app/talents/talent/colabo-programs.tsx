import type { Route } from "./+types/colabo-programs";
import { DataTable as ProgramDataTable } from "../../programs/data-table";
import { columns as programColumns } from "../../programs/columns";
import { TabList } from "./tab-list";
import {
  getDataTableParams,
  useDataTableProps,
} from "~/hooks/use-data-table-props";

export async function loader({ params, request }: Route.LoaderArgs) {
  const { findColaboProgramsByTalentId } = await import(
    "~/services/program.server"
  );
  const talentId = Number(params.talentId);
  const dataTableParams = getDataTableParams(request);

  const { programs, count } = await findColaboProgramsByTalentId(
    talentId,
    dataTableParams
  );

  return { colabooPrograms: programs, count };
}

export const handle = {
  breadcrumb: "タレントのコラボプログラム一覧",
};

export default function TalentPage({
  params,
  loaderData,
}: Route.ComponentProps) {
  const {
    pagination,
    setPagination,
    columnFilters,
    setColumnFilters,
    sorting,
    setSorting,
  } = useDataTableProps();

  return (
    <>
      <TabList talentId={params.talentId} activeTab="colabo-programs" />
      <div className="py-8 px-4 ">
        <div className="container mx-auto">
          <h3 className=" font-medium">コラボプログラム一覧</h3>
          <ProgramDataTable
            data={loaderData.colabooPrograms}
            columns={programColumns}
            rowCount={loaderData.count}
            pagination={pagination}
            onPaginationChange={setPagination}
            columnFilters={columnFilters}
            onColumnFiltersChange={setColumnFilters}
            sorting={sorting}
            onSortingChange={setSorting}
          />
        </div>
      </div>
    </>
  );
}
