import { data, useActionData, useSubmit } from "react-router";
import { ActionError } from "~/components/action-error";
import { readErrorMessage } from "~/lib/internalApi.server";
import { apiError, requireAdmin } from "~/services/accessToken.server";
import type z from "zod";

import type { Route } from "./+types/index";
import { channelColumns } from "./channel-columns";
import { DataTable } from "~/components/data-table";
import {
  AddChannelDialog,
  formSchema as AddChannelFormScheme,
} from "./add-channel-dialog";

export async function loader({ params, request }: Route.LoaderArgs) {
  const { api, session, headers } = await requireAdmin(request);
  const res = await api.talents[":talentId"].channels.$get({
    param: { talentId: params.talentId },
  });
  if (!res.ok) throw await apiError(res, session);
  return data(await res.json(), { headers });
}

export default function TalentPage({
  params,
  loaderData,
}: Route.ComponentProps) {
  const submit = useSubmit();
  const actionData = useActionData<typeof action>();

  const handleAddChannel = async (
    data: z.infer<typeof AddChannelFormScheme>
  ) => {
    console.log("Submitting data:", data);
    await submit(
      { ...data },
      {
        method: "post",
      }
    );
  };

  return (
    <>
      <div className="py-8 px-4 ">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-4">
            <h3 className=" font-medium">チャンネル一覧</h3>
            <AddChannelDialog onSubmit={handleAddChannel} />
          </div>
          <ActionError message={actionData?.error} />
          <DataTable data={loaderData.channels} columns={channelColumns} />
        </div>
      </div>
    </>
  );
}

export async function action({ request, params }: Route.ActionArgs) {
  const { api, session, headers } = await requireAdmin(request);

  const formData = await request.formData();
  const parseResult = AddChannelFormScheme.safeParse(
    Object.fromEntries(formData)
  );
  if (!parseResult.success) {
    return data(
      { error: "有効なURLを入力してください。" },
      { status: 400, headers }
    );
  }

  // チャンネル情報の取得（YouTube・Twitch・ツイキャスのAPI）は worker が行う
  const res = await api.talents[":talentId"].channels.$post({
    param: { talentId: params.talentId },
    json: { url: parseResult.data.url },
  });
  if (res.status === 400 || res.status === 409) {
    return data(
      { error: await readErrorMessage(res) },
      { status: res.status, headers }
    );
  }
  if (!res.ok) throw await apiError(res, session);

  return data({ error: null }, { headers });
}
