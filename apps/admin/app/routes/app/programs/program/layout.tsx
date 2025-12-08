import { PageHeader } from "~/components/page-header";
import type { Route } from "./+types/layout";
import { Outlet } from "react-router";

export async function loader({ params }: Route.LoaderArgs) {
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

export default function ProgramPageLayout({
  loaderData,
}: Route.ComponentProps) {
  return (
    <div>
      <PageHeader
        title={loaderData.program.title}
        description={loaderData.program.platform}
      />
      <Outlet />
    </div>
  );
}
