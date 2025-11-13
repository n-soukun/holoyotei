import { PageHeader } from "~/components/page-header";
import type { Route } from "./+types/layout";
import { Outlet } from "react-router";
import { ButtonGroup } from "~/components/ui/button-group";
import { Button } from "~/components/ui/button";

export async function loader({ params }: Route.LoaderArgs) {
  const { findTalentById } = await import("~/services/talents.server");
  const talentId = Number(params.talentId);
  const talent = await findTalentById(talentId);
  if (!talent) {
    throw new Response("Not Found", { status: 404 });
  }

  return { talent };
}

export const handle = {
  breadcrumb: "タレント詳細",
};

export default function TalentPageLayout({ loaderData }: Route.ComponentProps) {
  return (
    <div>
      <PageHeader
        title={loaderData.talent.nameJp}
        description={loaderData.talent.nameEn}
        iconUrl={loaderData.talent.icon}
        bgUrl={loaderData.talent.banner ?? undefined}
      />
      <Outlet />
    </div>
  );
}
