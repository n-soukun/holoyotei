import type { Route } from "./+types/index";

import { columns } from "./columns";
import { DataTable } from "./data-table";
import { PageHeader } from "~/components/page-header";
import { data } from "react-router";
import { apiError, requireAdmin } from "~/services/accessToken.server";

export async function loader({ request }: Route.LoaderArgs) {
  const { api, session, headers } = await requireAdmin(request);
  const res = await api.users.$get();
  if (!res.ok) throw await apiError(res, session);
  return data(await res.json(), { headers });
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
