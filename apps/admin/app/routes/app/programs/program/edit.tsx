import { data } from "react-router";
import { requireAdmin } from "~/services/accessToken.server";
import type { Route } from "./+types/edit";
import { PageHeader } from "~/components/page-header";

export const handle = {
  breadcrumb: "プログラム編集",
};

// プログラムは親のレイアウトが取得する
export default function ProgramEditPage() {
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
