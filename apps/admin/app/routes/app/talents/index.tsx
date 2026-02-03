import { findManyTalents } from "~/services/talents.server";
import type { Route } from "./+types/index";

import { columns } from "./columns";
import { DataTable } from "./data-table";
import { PageHeader } from "~/components/page-header";
import {
  useDataTableProps,
  getDataTableParams,
} from "~/hooks/use-data-table-props";

export async function loader({ request }: Route.LoaderArgs) {
  const { pagination, columnFilters } = getDataTableParams(request);

  const { talents, count } = await findManyTalents({
    pagination,
    columnFilters,
  });

  return { talents, count };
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
