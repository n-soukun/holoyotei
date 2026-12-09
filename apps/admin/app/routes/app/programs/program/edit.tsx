import { data } from "react-router";
import { apiError, requireAdmin } from "~/services/accessToken.server";
import type { Route } from "./+types/edit";
import { PageHeader } from "~/components/page-header";

export const handle = {
  breadcrumb: "プログラム編集",
};

export async function loader({ params, request }: Route.LoaderArgs) {
  const { api, session, headers } = await requireAdmin(request);
  const res = await api.programs[":programId"].$get({
    param: { programId: params.programId },
  });
  if (!res.ok) throw await apiError(res, session);
  return data({ program: await res.json() }, { headers });
}

export default function ProgramEditPage({
  loaderData,
}: Route.ComponentProps) {
  return (
    <div>
      <div className="py-8 px-4 ">
        <div className="container mx-auto">
          <h3 className=" font-medium mb-4">基本情報の編集</h3>
          <p>編集機能は実装中です。</p>
        </div>
      </div>
    </div>
  );
}

export async function action({ request }: Route.ActionArgs) {
  // 実装予定（管理者以外は呼べないようにだけしておく）
  const { headers } = await requireAdmin(request);
  return data(null, { headers });
}
