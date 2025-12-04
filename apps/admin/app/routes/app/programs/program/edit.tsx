import { redirect } from "react-router";
import type { Route } from "./+types/edit";
import { PageHeader } from "~/components/page-header";

export const handle = {
  breadcrumb: "プログラム編集",
};

export async function loader({ params }: Route.LoaderArgs) {
  const { findProgramById } = await import("~/services/program.server");
  const programId = Number(params.programId);
  const program = await findProgramById(programId);
  if (!program) {
    throw new Response("Not Found", { status: 404 });
  }
  return { program };
}

export default async function ProgramEditPage({
  loaderData,
}: Route.ComponentProps) {
  return (
    <div>
      <div className="py-8 px-4 ">
        <div className="container mx-auto">
          <h3 className=" font-medium mb-4">基本情報の編集</h3>
          <p>編集機能は実装中です。</p>
        </div>
      </div>
    </div>
  );
}

export async function action({ params, request }: Route.ActionArgs) {
    // 実装予定
    return null;
}
