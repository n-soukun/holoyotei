import type { Route } from "./+types/program";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Field, FieldGroup, FieldLabel } from "~/components/ui/field";
import { Link, redirect } from "react-router";
import { Button } from "~/components/ui/button";

export async function loader({ params }: Route.ComponentProps) {
  const { findProgramById } = await import("~/services/program.server");
  const programId = Number(params.programId);
  const program = await findProgramById(programId);

  if (!program) {
    throw new Response("Not Found", { status: 404 });
  }

  return { program };
}

export const handle = {
  breadcrumb: "プログラム詳細",
};

export default function TalentChannelPage({
  params,
  loaderData,
}: Route.ComponentProps) {
  return (
    <div className="py-8 px-4 ">
      <div className="container mx-auto">
        <h3 className=" font-medium">チャンネル詳細</h3>
        <Card className="mt-4">
          <CardContent>
            <FieldGroup>
              <Field>
                <FieldLabel>タイトル</FieldLabel>
                {loaderData.program.title}
              </Field>
            </FieldGroup>
          </CardContent>
        </Card>
        <h3 className=" mt-8 mb-4 font-medium">プログラムの変更</h3>
        <Card className="mt-4 flex-row items-center">
          <CardHeader className=" grow">
            <CardTitle>プログラムの削除</CardTitle>
            <CardDescription>
              一度削除したプログラムは復元できません。注意して操作してください。
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form method="post">
              <input type="hidden" name="_action" value="delete" />
              <Button variant="destructive">削除</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export async function action({ request, params }: Route.ActionArgs) {
  const { deleteProgram } = await import("~/services/program.server");
  const programId = Number(params.programId);
  const formData = await request.formData();
  const actionType = formData.get("_action");
  if (actionType === "delete") {
    await deleteProgram(programId);
    return redirect(`/app/programs`);
  }
  return null;
}
