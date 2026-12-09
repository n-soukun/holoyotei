import type { Route } from "./+types/channel";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";
import { data, Link, redirect } from "react-router";
import {
  apiError,
  requireAdmin,
  withAuthHeaders,
} from "~/services/accessToken.server";
import { Button } from "~/components/ui/button";

export const handle = {
  breadcrumb: "チャンネル詳細",
};

export async function loader({ params, request }: Route.LoaderArgs) {
  const { api, session, headers } = await requireAdmin(request);
  const res = await api.channels[":channelId"].$get({
    param: { channelId: params.channelId },
  });
  if (!res.ok) throw await apiError(res, session);
  return data({ channel: await res.json() }, { headers });
}

export default function TalentChannelPage({
  params,
  loaderData,
}: Route.ComponentProps) {
  return (
    <>
      <div className="py-8 px-4 ">
        <div className="container mx-auto">
          <h3 className=" font-medium">チャンネル詳細</h3>
          <Card className="mt-4">
            <CardContent>
              <FieldGroup>
                <Field>
                  <FieldLabel>チャンネルID</FieldLabel>
                  {loaderData.channel.channelId}
                </Field>
                <Field>
                  <FieldLabel>カスタムURL（ユーザー名）</FieldLabel>
                  {loaderData.channel.customUrl}
                </Field>
                <Field>
                  <FieldLabel>URL</FieldLabel>
                  <Link
                    to={loaderData.channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 underline"
                  >
                    {loaderData.channel.url}
                  </Link>
                </Field>
                <Field>
                  <FieldLabel>チャンネル登録者数</FieldLabel>
                  {loaderData.channel.subscriberCount.toLocaleString()}人
                </Field>
                <Field>
                  <FieldLabel>コールバックURL</FieldLabel>
                  {loaderData.channel.callbackUrl === ""
                    ? "未設定"
                    : loaderData.channel.callbackUrl}
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>
          <h3 className=" mt-8 mb-4 font-medium">チャンネルの変更</h3>
          <Card className="mt-4 flex-row items-center">
            <CardHeader className=" grow">
              <CardTitle>チャンネルの削除</CardTitle>
              <CardDescription>
                チャンネルを削除すると、このチャンネルに関連するすべての
                データが失われます。この操作は元に戻せません。
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form method="post">
                <input type="hidden" name="_action" value="deleteChannel" />
                <Button variant="destructive">削除</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}

export async function action({ request, params }: Route.ActionArgs) {
  const { api, session, headers } = await requireAdmin(request);
  const formData = await request.formData();
  if (formData.get("_action") !== "deleteChannel") {
    return data(null, { headers });
  }

  const res = await api.channels[":channelId"].$delete({
    param: { channelId: params.channelId },
  });
  if (!res.ok) throw await apiError(res, session);
  return withAuthHeaders(
    redirect(`/app/talents/${params.talentId}/channels`),
    headers
  );
}
