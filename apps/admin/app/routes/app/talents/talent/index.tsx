import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import type { Route } from "./+types/index";
import { TabList } from "./tab-list";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";
import { Link } from "react-router";
import { Button } from "~/components/ui/button";

export async function loader({ params }: Route.LoaderArgs) {
  const { findTalentById } = await import("~/services/talents.server");
  const talentId = Number(params.talentId);
  const talent = await findTalentById(talentId);
  if (!talent) {
    throw new Response("Not Found", { status: 404 });
  }
  return { talent };
}

export default function TalentPage({
  params,
  loaderData,
}: Route.ComponentProps) {
  return (
    <>
      <TabList talentId={params.talentId} activeTab="home" />
      <div className="py-8 px-4 ">
        <div className="container mx-auto">
          <h3 className=" font-medium">タレント詳細</h3>
          <Card className="mt-4">
            <CardContent>
              <FieldGroup>
                <Field>
                  <FieldLabel>誕生日</FieldLabel>
                  {loaderData.talent.birthday.getMonth() + 1}/
                  {loaderData.talent.birthday.getDate()}
                </Field>
                <Field>
                  <FieldLabel>デビュー日</FieldLabel>
                  {loaderData.talent.debut.toLocaleDateString()}
                </Field>
                <Field>
                  <FieldLabel>メインチャンネルURL</FieldLabel>
                  {loaderData.talent.youtubeChannelUrl ? (
                    <Link
                      to={loaderData.talent.youtubeChannelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 underline"
                    >
                      {loaderData.talent.youtubeChannelUrl}
                    </Link>
                  ) : (
                    "未設定"
                  )}
                </Field>
                <Field>
                  <FieldLabel>メインチャンネル登録者数</FieldLabel>
                  {loaderData.talent.youtubeSubscribers.toLocaleString()}人
                </Field>
                <Field>
                  <FieldLabel>活動状況</FieldLabel>
                  {loaderData.talent.isGraduated ? "卒業済み" : "活動中"}
                </Field>
                <Field>
                  <FieldLabel>種別</FieldLabel>
                  {loaderData.talent.isGroup
                    ? "グループタレント"
                    : "通常タレント"}
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>
          <h3 className=" mt-8 mb-4 font-medium">タレントの変更</h3>
          <Card className="flex-row items-center">
            <CardHeader className=" grow">
              <CardTitle>タレント情報の編集</CardTitle>
              <CardDescription>
                タレントの基本情報を編集します。
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to={`/app/talents/${params.talentId}/edit`}>
                <Button>編集</Button>
              </Link>
            </CardContent>
          </Card>
          <Card className="mt-4 flex-row items-center">
            <CardHeader className=" grow">
              <CardTitle>タレント情報の削除</CardTitle>
              <CardDescription>
                タレント情報を削除します。一度削除したタレント情報は復元できません。
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form
                method="post"
                action={`/app/talents/${params.talentId}/delete`}
              >
                <Button variant="destructive">削除</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
