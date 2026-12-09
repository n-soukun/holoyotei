import { redirect } from "react-router";
import { apiError, requireAdmin, withAuthHeaders } from "~/services/accessToken.server";
import type { Route } from "./+types/delete";

export async function action({ params, request }: Route.ActionArgs) {
  const { api, session, headers } = await requireAdmin(request);
  const res = await api.talents[":talentId"].$delete({ param: { talentId: params.talentId } });
  if (!res.ok) throw await apiError(res, session);
  return withAuthHeaders(redirect("/app/talents"), headers);
}
