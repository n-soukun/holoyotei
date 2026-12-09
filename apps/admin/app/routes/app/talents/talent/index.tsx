import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import type { Route } from "./+types/index";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";
import { Link } from "react-router";
import { formatDate } from "~/lib/utils";
import { Button } from "~/components/ui/button";
import { ConfirmDeleteButton } from "~/components/confirm-delete-button";
import { useTalent } from "./layout";

export default function TalentPage({ params }: Route.ComponentProps) {
  const talent = useTalent();
  return (
    <>
      <div className="py-8 px-4 ">
        <div className="container mx-auto">
          <h3 className=" font-medium">タレント詳細</h3>
          <Card className="mt-4">
            <CardContent>
              <FieldGroup>
                <Field>
                  <FieldLabel>誕生日</FieldLabel>
                  {formatDate(talent.birthday, {
                    month: "numeric",
                    day: "numeric",
                  })}
                </Field>
                <Field>
                  <FieldLabel>デビュー日</FieldLabel>
                  {formatDate(talent.debut)}
                </Field>
                <Field>
                  <FieldLabel>メインチャンネルURL</FieldLabel>
                  {talent.youtubeChannelUrl ? (
                    <Link
                      to={talent.youtubeChannelUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 underline"
                    >
                      {talent.youtubeChannelUrl}
                    </Link>
                  ) : (
                    "未設定"
                  )}
                </Field>
                <Field>
                  <FieldLabel>メインチャンネル登録者数</FieldLabel>
                  {talent.youtubeSubscribers.toLocaleString("ja-JP")}人
                </Field>
                <Field>
                  <FieldLabel>活動状況</FieldLabel>
                  {talent.isGraduated ? "卒業済み" : "活動中"}
                </Field>
                <Field>
                  <FieldLabel>種別</FieldLabel>
                  {talent.isGroup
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
              <ConfirmDeleteButton
                action={`/app/talents/${params.talentId}/delete`}
                title="タレントを削除しますか？"
                description={`「${talent.nameJp}」と、そのチャンネル・通知の設定を削除します。この操作は元に戻せません。`}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
