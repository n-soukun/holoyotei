import { data } from "react-router";
import { useDataTableProps } from "~/hooks/use-data-table-props";
import type { Route } from "./+types/index";

import { columns } from "./columns";
import { DataTable } from "./data-table";
import { PageHeader } from "~/components/page-header";
import { apiError, requireAdmin } from "~/services/accessToken.server";
import { getListQuery } from "~/lib/listQuery.server";

export async function loader({ request }: Route.LoaderArgs) {
  const { api, session, headers } = await requireAdmin(request);
  const { filters, ...query } = getListQuery(request);
  const res = await api.programs.$get({
    query: { ...query, title: filters.title, status: filters.status },
  });
  if (!res.ok) throw await apiError(res, session);
  return data(await res.json(), { headers });
}

export default function TalentsIndexRoute({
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
    <div>
      <PageHeader
        title="プログラム一覧"
        description="登録されているプログラムの一覧です。"
      />
      <div className="container mx-auto py-8 px-4">
        <DataTable
          columns={columns}
          data={loaderData.programs}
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
  );
}
