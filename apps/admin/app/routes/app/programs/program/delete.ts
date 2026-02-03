import { redirect } from "react-router";
import type { Route } from "./+types/delete";

export async function action({ params, request }: Route.ActionArgs) {
  const { deleteProgram } = await import("~/services/program.server");
  const programId = Number(params.programId);

  await deleteProgram(programId);
  return redirect("/app/programs");
}
