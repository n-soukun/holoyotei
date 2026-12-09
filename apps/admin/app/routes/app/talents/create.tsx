import { data, redirect, useActionData, useSubmit } from "react-router";
import type z from "zod";

import type { Route } from "./+types/create";

import { TalentForm, formSchema } from "./form";
import { PageHeader } from "~/components/page-header";
import { ActionError } from "~/components/action-error";
import { readErrorMessage } from "~/lib/internalApi.server";
import {
  apiError,
  requireAdmin,
  withAuthHeaders,
} from "~/services/accessToken.server";

export const handle = {
  breadcrumb: "タレント新規作成",
};

export default function TalentCreatePage() {
  const submit = useSubmit();
  const actionData = useActionData<typeof action>();

  const handleCreate = async (data: z.infer<typeof formSchema>) => {
    await submit(
      { data: JSON.stringify(data) },
      {
        method: "post",
        action: `/app/talents/create`,
      }
    );
  };

  return (
    <div>
      <PageHeader
        title="タレント新規作成"
        description="新しいタレントを登録します。"
      />
      <div className="py-8 px-4 ">
        <div className="container mx-auto">
          <ActionError message={actionData?.error} />
          <TalentForm onSubmit={handleCreate} />
        </div>
      </div>
    </div>
  );
}

export async function action({ request }: Route.ActionArgs) {
  const { api, session, headers } = await requireAdmin(request);

  const formData = await request.formData();
  const result = formSchema.safeParse(
    JSON.parse(String(formData.get("data") ?? "null"))
  );
  if (!result.success) {
    return data(
      { error: "入力内容を確認してください。" },
      { status: 400, headers }
    );
  }

  // YouTube チャンネルの情報の取得と保存は worker が行う
  const res = await api.talents.$post({ json: result.data });
  if (res.status === 400 || res.status === 409) {
    return data(
      { error: await readErrorMessage(res) },
      { status: res.status, headers }
    );
  }
  if (!res.ok) throw await apiError(res, session);

  const talent = await res.json();
  return withAuthHeaders(redirect(`/app/talents/${talent.id}`), headers);
}
