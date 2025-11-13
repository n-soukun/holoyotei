import { useSubmit } from "react-router";
import type z from "zod";

import type { Route } from "./+types/index";
import { TabList } from "../tab-list";
import { channelColumns } from "./channel-columns";
import { DataTable } from "~/components/data-table";
import {
  AddChannelDialog,
  formSchema as AddChannelFormScheme,
} from "./add-channel-dialog";

export async function loader({ params }: Route.LoaderArgs) {
  const { findChannelByTalentId } = await import("~/services/channel.server");
  const talentId = Number(params.talentId);

  const channels = await findChannelByTalentId(talentId);

  return { channels };
}

export default function TalentPage({
  params,
  loaderData,
}: Route.ComponentProps) {
  const submit = useSubmit();

  const handleAddChannel = async (
    data: z.infer<typeof AddChannelFormScheme>
  ) => {
    console.log("Submitting data:", data);
    await submit(
      { ...data },
      { method: "post", action: `/app/talents/${params.talentId}/channels` }
    );
  };

  return (
    <>
      <TabList talentId={params.talentId} activeTab="channels" />
      <div className="py-8 px-4 ">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-4">
            <h3 className=" font-medium">チャンネル一覧</h3>
            <AddChannelDialog onSubmit={handleAddChannel} />
          </div>
          <DataTable data={loaderData.channels} columns={channelColumns} />
        </div>
      </div>
    </>
  );
}

export async function action({ request, params }: Route.ActionArgs) {
  const { createChannelFromURL } = await import("~/services/channel.server");
  const talentId = Number(params.talentId);

  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  const parseResult = AddChannelFormScheme.safeParse(data);
  if (!parseResult.success) {
    return new Response(
      JSON.stringify({ errors: parseResult.error.format() }),
      {
        status: 400,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }
  await createChannelFromURL(talentId, parseResult.data.url);

  return new Response(null, { status: 204 });
}
