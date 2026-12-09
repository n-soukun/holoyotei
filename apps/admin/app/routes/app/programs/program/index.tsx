import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import type { Route } from "./+types/index";
import {
  Field,
  FieldContent,
  FieldGroup,
  FieldLabel,
} from "~/components/ui/field";
import { data, Link } from "react-router";
import { apiError, requireAdmin } from "~/services/accessToken.server";
import { Button } from "~/components/ui/button";
import { ScrollArea } from "~/components/ui/scroll-area";

export async function loader({ params, request }: Route.LoaderArgs) {
  const { api, session, headers } = await requireAdmin(request);
  const res = await api.programs[":programId"].$get({
    param: { programId: params.programId },
  });
  if (!res.ok) throw await apiError(res, session);
  return data({ program: await res.json() }, { headers });
}

export default function ProgramPage({
  params,
  loaderData,
}: Route.ComponentProps) {
  const { program } = loaderData;
  return (
    <>
      <div className="py-8 px-4">
        <div className="container mx-auto space-y-6">
          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle>概要</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 lg:grid-cols-[280px,1fr]">
                <FieldGroup className="gap-4">
                  <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    <Field className="rounded-xl border bg-background p-4">
                      <FieldLabel>視聴回数</FieldLabel>
                      <FieldContent>
                        <div className="text-base font-semibold">
                          {program.viewCount?.toLocaleString() ?? "-"}
                        </div>
                      </FieldContent>
                    </Field>
                    <Field className="rounded-xl border bg-background p-4">
                      <FieldLabel>同時接続数</FieldLabel>
                      <FieldContent>
                        <div className="text-base font-semibold">
                          {program.concurrentViewers?.toLocaleString() ?? "-"}
                        </div>
                      </FieldContent>
                    </Field>
                    <Field className="rounded-xl border bg-background p-4">
                      <FieldLabel>動画時間</FieldLabel>
                      <FieldContent>
                        <div className="text-base font-semibold">
                          {program.duration ? `${program.duration}秒` : "-"}
                        </div>
                      </FieldContent>
                    </Field>
                  </div>

                  <Field className="rounded-xl border bg-background p-4">
                    <FieldLabel>メインタレント</FieldLabel>
                    <FieldContent>
                      {program.talent ? (
                        <Link
                          to={`/app/talents/${program.talent.id}`}
                          className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
                        >
                          {program.talent.icon && (
                            <img
                              src={program.talent.icon}
                              alt=""
                              className="h-6 w-6 rounded-full object-cover"
                            />
                          )}
                          {program.talent.nameJp}
                        </Link>
                      ) : (
                        <span className="text-muted-foreground">なし</span>
                      )}
                    </FieldContent>
                  </Field>

                  <Field className="rounded-xl border bg-background p-4">
                    <FieldLabel>説明</FieldLabel>
                    <FieldContent>
                      <ScrollArea className="h-64 rounded-lg bg-muted/40">
                        <div className="whitespace-pre-wrap p-4 text-sm leading-6 text-muted-foreground">
                          {program.description}
                        </div>
                      </ScrollArea>
                    </FieldContent>
                  </Field>
                </FieldGroup>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>配信情報</CardTitle>
              </CardHeader>
              <CardContent>
                <FieldGroup className="grid gap-3 sm:grid-cols-2">
                  <Field className="rounded-lg border p-4 sm:col-span-2">
                    <FieldLabel>URL</FieldLabel>
                    <FieldContent>
                      <Link
                        to={program.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all font-medium text-primary underline-offset-4 hover:underline"
                      >
                        {program.url}
                      </Link>
                    </FieldContent>
                  </Field>
                  <Field className="rounded-lg border p-4">
                    <FieldLabel>プラットフォーム</FieldLabel>
                    <FieldContent>{program.platform}</FieldContent>
                  </Field>
                  <Field className="rounded-lg border p-4">
                    <FieldLabel>Video ID</FieldLabel>
                    <FieldContent>{program.videoId}</FieldContent>
                  </Field>
                  <Field className="rounded-lg border p-4">
                    <FieldLabel>ステータス</FieldLabel>
                    <FieldContent>
                      {program.status === 0
                        ? "配信予定"
                        : program.status === 1
                          ? "配信中"
                          : "配信終了"}
                    </FieldContent>
                  </Field>
                  <Field className="rounded-lg border p-4">
                    <FieldLabel>埋め込み許可</FieldLabel>
                    <FieldContent>
                      {program.isEmbeddable ? "許可" : "不可"}
                    </FieldContent>
                  </Field>
                </FieldGroup>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>日時・統計</CardTitle>
              </CardHeader>
              <CardContent>
                <FieldGroup className="grid gap-3 sm:grid-cols-2">
                  <Field className="rounded-lg border p-4">
                    <FieldLabel>開始予定日時</FieldLabel>
                    <FieldContent>
                      {new Date(program.scheduledStartTime).toLocaleString()}
                    </FieldContent>
                  </Field>
                  <Field className="rounded-lg border p-4">
                    <FieldLabel>終了予定日時</FieldLabel>
                    <FieldContent>
                      {program.scheduledEndTime
                        ? new Date(program.scheduledEndTime).toLocaleString()
                        : "-"}
                    </FieldContent>
                  </Field>
                  <Field className="rounded-lg border p-4">
                    <FieldLabel>実際の開始日時</FieldLabel>
                    <FieldContent>
                      {program.actualStartTime
                        ? new Date(program.actualStartTime).toLocaleString()
                        : "-"}
                    </FieldContent>
                  </Field>
                  <Field className="rounded-lg border p-4">
                    <FieldLabel>実際の終了日時</FieldLabel>
                    <FieldContent>
                      {program.actualEndTime
                        ? new Date(program.actualEndTime).toLocaleString()
                        : "-"}
                    </FieldContent>
                  </Field>
                  <Field className="rounded-lg border p-4">
                    <FieldLabel>データ作成日時</FieldLabel>
                    <FieldContent>
                      {new Date(program.createdAt).toLocaleString()}
                    </FieldContent>
                  </Field>
                  <Field className="rounded-lg border p-4">
                    <FieldLabel>最終更新日時</FieldLabel>
                    <FieldContent>
                      {new Date(program.updatedAt).toLocaleString()}
                    </FieldContent>
                  </Field>
                </FieldGroup>
              </CardContent>
            </Card>
          </div>
          <div>
            <h3 className="font-medium mb-4">操作</h3>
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
            <Card className="flex-row mt-4 items-center">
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
    </>
  );
}
