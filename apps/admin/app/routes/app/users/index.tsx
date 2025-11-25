import type { Route } from "./+types/index";

import { columns } from "./columns";
import { DataTable } from "./data-table";
import { PageHeader } from "~/components/page-header";
import { findAllUsers } from "~/services/user.server";

export async function loader() {
  const users = await findAllUsers();
  return { users };
}

export default function TalentsIndexRoute({
  loaderData,
}: Route.ComponentProps) {
  return (
    <div>
      <PageHeader
        title="ユーザー一覧"
        description="登録されているユーザーの一覧です。"
      />
      <div className="container mx-auto py-8 px-4">
        <DataTable columns={columns} data={loaderData.users} />
      </div>
    </div>
  );
}
