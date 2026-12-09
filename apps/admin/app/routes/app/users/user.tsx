import { PageHeader } from "~/components/page-header";
import type { Route } from "./+types/user";
import { data } from "react-router";
import { apiError, requireAdmin } from "~/services/accessToken.server";
import { Card, CardContent } from "~/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";

export async function loader({ params, request }: Route.LoaderArgs) {
  const { api, session, headers } = await requireAdmin(request);
  const res = await api.users[":userId"].$get({ param: { userId: params.userId } });
  if (!res.ok) throw await apiError(res, session);
  return data({ user: await res.json() }, { headers });
}

export const handle = {
  breadcrumb: "ユーザー詳細",
};

export default function UserPage({ loaderData }: Route.ComponentProps) {
  return (
    <>
      <PageHeader
        title={loaderData.user.name ?? "名前未設定"}
        description={loaderData.user.email}
        iconUrl={loaderData.user.icon ?? undefined}
      />
      <div className="py-8 px-4 ">
        <div className="container mx-auto">
          <h3 className=" font-medium">ユーザー詳細</h3>
          <Card className="mt-4">
            <CardContent>
              <FieldGroup>
                <Field>
                  <FieldLabel>メールアドレス</FieldLabel>
                  {loaderData.user.email}
                </Field>
                <Field>
                  <FieldLabel>言語設定</FieldLabel>
                  {loaderData.user.locale}
                </Field>
                <Field>
                  <FieldLabel>テーマ設定</FieldLabel>
                  {loaderData.user.theme}
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
