import { data } from "react-router";
import { apiError, requireAdmin } from "~/services/accessToken.server";
import { getListQuery } from "~/lib/listQuery.server";
import type { Route } from "./+types/index";

import { columns } from "./columns";
import { DataTable } from "./data-table";
import { PageHeader } from "~/components/page-header";
import { useDataTableProps } from "~/hooks/use-data-table-props";

export async function loader({ request }: Route.LoaderArgs) {
  const { api, session, headers } = await requireAdmin(request);
  const { filters, page, pageSize } = getListQuery(request);
  const res = await api.talents.$get({ query: { page, pageSize, nameJp: filters.nameJp } });
  if (!res.ok) throw await apiError(res, session);
  return data(await res.json(), { headers });
}

export default function TalentsIndexRoute({
  loaderData,
}: Route.ComponentProps) {
  const { pagination, setPagination, columnFilters, setColumnFilters } =
    useDataTableProps();

  return (
    <div>
      <PageHeader
        title="タレント一覧"
        description="登録されているタレントの一覧です。"
      />
      <div className="container mx-auto py-8 px-4">
        <DataTable
          columns={columns}
          data={loaderData.talents}
          rowCount={loaderData.count}
          pagination={pagination}
          onPaginationChange={setPagination}
          columnFilters={columnFilters}
          onColumnFiltersChange={setColumnFilters}
        />
      </div>
    </div>
  );
}
