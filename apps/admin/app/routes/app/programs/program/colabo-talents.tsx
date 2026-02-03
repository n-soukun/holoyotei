import type { Route } from "./+types/colabo-talents";
import { DataTable } from "../../talents/data-table";
import { columns } from "../../talents/columns";
import { TabList } from "./tab-list";
import {
  getDataTableParams,
  useDataTableProps,
} from "~/hooks/use-data-table-props";

export async function loader({ params, request }: Route.LoaderArgs) {
  const { findColaboTalentsByProgramId } = await import(
    "~/services/talents.server"
  );
  const programId = Number(params.programId);
  const { pagination, columnFilters } = getDataTableParams(request);

  const { talents, count } = await findColaboTalentsByProgramId(programId, {
    pagination,
    columnFilters,
  });

  if (!talents) {
    throw new Response("Not Found", { status: 404 });
  }

  return { colaboTalents: talents, count };
}

export const handle = {
  breadcrumb: "コラボタレント一覧",
};

export default function ProgramColaboTalentsPage({
  params,
  loaderData,
}: Route.ComponentProps) {
  const { pagination, setPagination, columnFilters, setColumnFilters } =
    useDataTableProps();

  return (
    <>
      <TabList programId={params.programId} activeTab="colabo-talents" />
      <div className="py-8 px-4 ">
        <div className="container mx-auto">
          <h3 className=" font-medium">コラボタレント一覧</h3>
          <DataTable
            data={loaderData.colaboTalents}
            columns={columns}
            rowCount={loaderData.count}
            pagination={pagination}
            onPaginationChange={setPagination}
            columnFilters={columnFilters}
            onColumnFiltersChange={setColumnFilters}
          />
        </div>
      </div>
    </>
  );
}
