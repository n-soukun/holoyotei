import { findAllTalents } from "~/services/talents.server";
import type { Route } from "./+types/index";

import { columns } from "./columns";
import { DataTable } from "./data-table";
import { Link } from "react-router";
import { PageHeader } from "~/components/page-header";

export async function loader() {
  const talents = await findAllTalents();
  return { talents };
}

export default function TalentsIndexRoute({
  loaderData,
}: Route.ComponentProps) {
  return (
    <div>
      <PageHeader
        title="タレント一覧"
        description="登録されているタレントの一覧です。"
      />
      <div className="container mx-auto py-8 px-4">
        <DataTable columns={columns} data={loaderData.talents} />
      </div>
    </div>
  );
}
