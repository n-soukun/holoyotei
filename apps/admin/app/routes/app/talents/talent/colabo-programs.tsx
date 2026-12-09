import type { Route } from "./+types/colabo-programs";
import { DataTable as ProgramDataTable } from "../../programs/data-table";
import { columns as programColumns } from "../../programs/columns";
import { data } from "react-router";
import { useDataTableProps } from "~/hooks/use-data-table-props";
import { getListQuery } from "~/lib/listQuery.server";
import { apiError, requireAdmin } from "~/services/accessToken.server";

export async function loader({ params, request }: Route.LoaderArgs) {
  const { api, session, headers } = await requireAdmin(request);
  const { filters, ...query } = getListQuery(request);
  const res = await api.programs.$get({
    query: { ...query, title: filters.title, status: filters.status, colaboTalentId: params.talentId },
  });
  if (!res.ok) throw await apiError(res, session);
  const { programs, count } = await res.json();
  return data({ colabooPrograms: programs, count }, { headers });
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
