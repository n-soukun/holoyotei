import {
  getDataTableParams,
  useDataTableProps,
} from "~/hooks/use-data-table-props";
import type { Route } from "./+types/index";

import { columns } from "./columns";
import { DataTable } from "./data-table";
import { PageHeader } from "~/components/page-header";
import { findManyPrograms } from "~/services/program.server";

export async function loader({ request }: Route.LoaderArgs) {
  const { pagination, columnFilters, sorting } = getDataTableParams(request);
  const { programs, count } = await findManyPrograms({
    pagination,
    columnFilters,
    sorting,
  });
  return { programs, count };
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
