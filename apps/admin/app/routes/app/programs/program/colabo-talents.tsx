import type { Route } from "./+types/colabo-talents";
import { DataTable } from "../../talents/data-table";
import { columns } from "../../talents/columns";
import { data } from "react-router";
import { useDataTableProps } from "~/hooks/use-data-table-props";
import { getListQuery } from "~/lib/listQuery.server";
import { apiError, requireAdmin } from "~/services/accessToken.server";

export async function loader({ params, request }: Route.LoaderArgs) {
  const { api, session, headers } = await requireAdmin(request);
  const { filters, page, pageSize } = getListQuery(request);
  const res = await api.talents.$get({
    query: { page, pageSize, nameJp: filters.nameJp, colaboProgramId: params.programId },
  });
  if (!res.ok) throw await apiError(res, session);
  const { talents, count } = await res.json();
  return data({ colaboTalents: talents, count }, { headers });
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
