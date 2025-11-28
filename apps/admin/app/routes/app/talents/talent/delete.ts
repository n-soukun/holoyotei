import { redirect } from "react-router";
import type { Route } from "./+types/delete";

export async function action({ params, request }: Route.ActionArgs) {
  const { deleteTalent } = await import("~/services/talents.server");
  const talentId = Number(params.talentId);

  await deleteTalent(talentId);
  return redirect("/app/talents");
}
