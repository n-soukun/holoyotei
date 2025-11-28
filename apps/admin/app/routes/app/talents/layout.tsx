import { Outlet } from "react-router";

import type { Route } from "./+types/layout";

export const handle = {
  breadcrumb: "タレント一覧",
};

export default function TalentPageLayout({ loaderData }: Route.ComponentProps) {
  return <Outlet />;
}
