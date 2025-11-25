import { PageHeader } from "~/components/page-header";
import type { Route } from "./+types/user";
import { Card, CardContent } from "~/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";

export async function loader({ params }: Route.ComponentProps) {
  const { findUserById } = await import("~/services/user.server");
  const user = await findUserById(params.userId);

  if (!user) {
    throw new Response("Not Found", { status: 404 });
  }

  return { user };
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
