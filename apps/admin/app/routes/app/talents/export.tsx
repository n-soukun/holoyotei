import { data } from "react-router";
import { apiError, requireAdmin } from "~/services/accessToken.server";
import type { Route } from "./+types/export";
import { Button } from "~/components/ui/button";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

export const handle = {
  breadcrumb: "エクスポート",
};

export async function loader({ request }: Route.LoaderArgs) {
  const { api, session, headers } = await requireAdmin(request);
  const res = await api.talents.export.$get();
  if (!res.ok) throw await apiError(res, session);
  return data((await res.json()).talents, { headers });
}

export default function TalentExportRoute({
  loaderData,
}: Route.ComponentProps) {
  const [icon, setIcon] = useState(<Copy />);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(JSON.stringify(loaderData, null, 2));
    setIcon(<Check />);
    setTimeout(() => {
      setIcon(<Copy />);
    }, 2000);
  };

  return (
    <div className="p-4">
      <Button onClick={copyToClipboard}>
        {icon}
        コピー
      </Button>
      <pre className=" mt-2 border p-2 rounded bg-muted text-xs">
        <code>{JSON.stringify(loaderData, null, 2)}</code>
      </pre>
    </div>
  );
}
