import { createExportDataForHoloRelationMap } from "~/services/talents.server";
import type { Route } from "./+types/export";
import { Button } from "~/components/ui/button";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

export const handle = {
  breadcrumb: "エクスポート",
};

export async function loader() {
  const data = await createExportDataForHoloRelationMap();
  return data;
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
