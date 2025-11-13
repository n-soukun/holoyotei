import type { Route } from "./+types/index";

import { columns } from "./columns";
import { DataTable } from "./data-table";
import { PageHeader } from "~/components/page-header";
import { findAllPrograms } from "~/services/program.server";

export async function loader() {
  const programs = await findAllPrograms();
  return { programs };
}

export const handle = {
  breadcrumb: "プログラム一覧",
};

export default function TalentsIndexRoute({
  loaderData,
}: Route.ComponentProps) {
  return (
    <div>
      <PageHeader
        title="プログラム一覧"
        description="登録されているプログラムの一覧です。"
      />
      <div className="container mx-auto py-8 px-4">
        <DataTable columns={columns} data={loaderData.programs} />
      </div>
    </div>
  );
}
