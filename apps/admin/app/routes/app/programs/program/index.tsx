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
  const { findProgramById } = await import("~/services/program.server");
  const programId = Number(params.programId);
  const program = await findProgramById(programId);
  if (!program) {
    throw new Response("Not Found", { status: 404 });
  }
  return { program };
}

export default function ProgramPage({
  params,
  loaderData,
}: Route.ComponentProps) {
  const { program } = loaderData;
  return (
    <>
      <TabList programId={params.programId} activeTab="home" />
      <div className="py-8 px-4 ">
        <div className="container mx-auto space-y-8">
          <div>
            <h3 className="font-medium mb-4">基本情報</h3>
            <Card>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="md:col-span-1">
                    <img
                      src={program.thumbnail}
                      alt={program.title}
                      className="w-full rounded-lg shadow-sm aspect-video object-cover"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <FieldGroup>
                      <Field>
                        <FieldLabel>タイトル</FieldLabel>
                        <div className="font-bold text-lg">{program.title}</div>
                      </Field>
                      <Field>
                        <FieldLabel>説明</FieldLabel>
                        <div className="whitespace-pre-wrap text-sm text-muted-foreground max-h-40 overflow-y-auto border p-2 rounded bg-muted/20">
                          {program.description}
                        </div>
                      </Field>
                    </FieldGroup>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-medium mb-4">配信情報</h3>
              <Card>
                <CardContent className="pt-6">
                  <FieldGroup>
                    <Field>
                      <FieldLabel>プラットフォーム</FieldLabel>
                      {program.platform}
                    </Field>
                    <Field>
                      <FieldLabel>Video ID</FieldLabel>
                      {program.videoId}
                    </Field>
                    <Field>
                      <FieldLabel>URL</FieldLabel>
                      <Link
                        to={program.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-500 underline break-all"
                      >
                        {program.url}
                      </Link>
                    </Field>
                    <Field>
                      <FieldLabel>ステータス</FieldLabel>
                      {program.status}
                    </Field>
                    <Field>
                      <FieldLabel>埋め込み許可</FieldLabel>
                      {program.isEmbeddable ? "許可" : "不可"}
                    </Field>
                    <Field>
                      <FieldLabel>メインタレント</FieldLabel>
                      {program.talent ? (
                        <Link
                          to={`/app/talents/${program.talent.id}`}
                          className="text-blue-500 underline flex items-center gap-2"
                        >
                          {program.talent.icon && (
                            <img
                              src={program.talent.icon}
                              alt=""
                              className="w-6 h-6 rounded-full"
                            />
                          )}
                          {program.talent.nameJp}
                        </Link>
                      ) : (
                        "なし"
                      )}
                    </Field>
                  </FieldGroup>
                </CardContent>
              </Card>
            </div>

            <div>
              <h3 className="font-medium mb-4">日時・統計</h3>
              <Card>
                <CardContent className="pt-6">
                  <FieldGroup>
                    <Field>
                      <FieldLabel>開始予定日時</FieldLabel>
                      {new Date(program.scheduledStartTime).toLocaleString()}
                    </Field>
                    <Field>
                      <FieldLabel>終了予定日時</FieldLabel>
                      {program.scheduledEndTime
                        ? new Date(program.scheduledEndTime).toLocaleString()
                        : "-"}
                    </Field>
                    <Field>
                      <FieldLabel>実際の開始日時</FieldLabel>
                      {program.actualStartTime
                        ? new Date(program.actualStartTime).toLocaleString()
                        : "-"}
                    </Field>
                    <Field>
                      <FieldLabel>実際の終了日時</FieldLabel>
                      {program.actualEndTime
                        ? new Date(program.actualEndTime).toLocaleString()
                        : "-"}
                    </Field>
                    <Field>
                      <FieldLabel>動画時間</FieldLabel>
                      {program.duration ? `${program.duration}秒` : "-"}
                    </Field>
                    <Field>
                      <FieldLabel>視聴回数</FieldLabel>
                      {program.viewCount?.toLocaleString() ?? "-"} 回
                    </Field>
                    <Field>
                      <FieldLabel>同時接続数</FieldLabel>
                      {program.concurrentViewers?.toLocaleString() ?? "-"} 人
                    </Field>
                    <Field>
                      <FieldLabel>データ作成日時</FieldLabel>
                      {new Date(program.createdAt).toLocaleString()}
                    </Field>
                    <Field>
                      <FieldLabel>最終更新日時</FieldLabel>
                      {new Date(program.updatedAt).toLocaleString()}
                    </Field>
                  </FieldGroup>
                </CardContent>
              </Card>
            </div>
          </div>

          <div>
            <h3 className="font-medium mb-4">操作</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="flex-row items-center">
                <CardHeader className="grow">
                  <CardTitle>プログラム情報の編集</CardTitle>
                  <CardDescription>
                    プログラムの基本情報を編集します。
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Link to={`/app/programs/${params.programId}/edit`}>
                    <Button>編集</Button>
                  </Link>
                </CardContent>
              </Card>
              <Card className="flex-row items-center">
                <CardHeader className="grow">
                  <CardTitle>プログラムの削除</CardTitle>
                  <CardDescription>
                    プログラムを削除します。一度削除したプログラムは復元できません。
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form
                    method="post"
                    action={`/app/programs/${params.programId}/delete`}
                  >
                    <Button variant="destructive">削除</Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
