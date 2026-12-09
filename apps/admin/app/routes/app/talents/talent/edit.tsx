import { data, redirect, useActionData, useSubmit } from "react-router";
import type z from "zod";

import type { Route } from "./+types/edit";

import { TalentForm, formSchema } from "../form";
import { ActionError } from "~/components/action-error";
import { toDateInputValue } from "~/lib/utils";
import { readErrorMessage } from "~/lib/internalApi.server";
import {
  apiError,
  requireAdmin,
  withAuthHeaders,
} from "~/services/accessToken.server";

export const handle = {
  breadcrumb: "タレント編集",
};

export async function loader({ params, request }: Route.LoaderArgs) {
  const { api, session, headers } = await requireAdmin(request);
  const res = await api.talents[":talentId"].$get({
    param: { talentId: params.talentId },
  });
  if (!res.ok) throw await apiError(res, session);
  return data({ talent: await res.json() }, { headers });
}

export default function TalentEditPage({ loaderData }: Route.ComponentProps) {
  const actionData = useActionData<typeof action>();
  const { talent } = loaderData;
  const defaultValues = {
    nameJp: talent.nameJp,
    nameEn: talent.nameEn,
    birthday: toDateInputValue(talent.birthday),
    debut: toDateInputValue(talent.debut),
    youtubeChannelUrl: talent.youtubeChannelUrl ?? undefined,
    isGraduated: talent.isGraduated,
    isGroup: talent.isGroup,
  };

  const submit = useSubmit();

  const handleEdit = async (data: z.infer<typeof formSchema>) => {
    await submit(
      { data: JSON.stringify(data) },
      {
        method: "post",
        action: `/app/talents/${talent.id}/edit`,
      }
    );
  };

  return (
    <div>
      <div className="py-8 px-4 ">
        <div className="container mx-auto">
          <h3 className=" font-medium mb-4">基本情報の編集</h3>
          <ActionError message={actionData?.error} />
          <TalentForm defaultValues={defaultValues} onSubmit={handleEdit} />
        </div>
      </div>
    </div>
  );
}

export async function action({ params, request }: Route.ActionArgs) {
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
  const res = await api.talents[":talentId"].$put({
    param: { talentId: params.talentId },
    json: result.data,
  });
  if (res.status === 400 || res.status === 409) {
    return data(
      { error: await readErrorMessage(res) },
      { status: res.status, headers }
    );
  }
  if (!res.ok) throw await apiError(res, session);

  return withAuthHeaders(redirect(`/app/talents/${params.talentId}`), headers);
}
