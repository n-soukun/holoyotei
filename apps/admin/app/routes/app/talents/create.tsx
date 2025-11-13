import { redirect, useSubmit } from "react-router";
import type z from "zod";

import type { Prisma } from "@holoyotei/db";

import type { Route } from "./+types/create";

import { TalentForm, formSchema } from "./form";
import { PageHeader } from "~/components/page-header";

export const handle = {
  breadcrumb: "タレント新規作成",
};

export default async function TalentCreatePage() {
  const submit = useSubmit();

  const handleCreate = async (data: z.infer<typeof formSchema>) => {
    await submit(
      { data: JSON.stringify(data) },
      {
        method: "post",
        action: `/app/talents/create`,
      }
    );
  };

  return (
    <div>
      <PageHeader
        title="タレント新規作成"
        description="新しいタレントを登録します。"
      />
      <div className="py-8 px-4 ">
        <div className="container mx-auto">
          <TalentForm onSubmit={handleCreate} />
        </div>
      </div>
    </div>
  );
}

export async function action({ request }: Route.ActionArgs) {
  const { fetchYTChannelFromURL } = await import("~/services/youtube.server");
  const { createTalent } = await import("~/services/talents.server");

  const formData = await request.formData();
  const json = JSON.parse(formData.get("data") as string);
  console.log("Received form data:", json);
  const result = formSchema.safeParse(json);
  if (!result.success) {
    return new Response(JSON.stringify({ errors: result.error.format() }), {
      status: 400,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }
  const talentData = result.data;

  const youtubeChannelInfo = await fetchYTChannelFromURL(
    talentData.youtubeChannelUrl
  );
  if (!youtubeChannelInfo) {
    return new Response(
      JSON.stringify({ error: "YouTubeチャンネルが見つかりませんでした。" }),
      {
        status: 400,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
  }

  const createTalentData: Prisma.TalentCreateInput = {
    nameJp: talentData.nameJp,
    nameEn: talentData.nameEn,
    birthday: new Date(talentData.birthday),
    debut: new Date(talentData.debut),
    icon: youtubeChannelInfo.snippet?.thumbnails?.default?.url ?? "",
    banner: youtubeChannelInfo.brandingSettings?.image?.bannerExternalUrl ?? "",
    youtubeChannelUrl: talentData.youtubeChannelUrl,
    youtubeSubscribers: parseInt(
      youtubeChannelInfo.statistics?.subscriberCount ?? "0",
      10
    ),
    isGraduated: talentData.isGraduated,
    isGroup: talentData.isGroup,
    ytChannels: {
      create: {
        channelId: youtubeChannelInfo.id!,
        customUrl: youtubeChannelInfo.snippet?.customUrl || "",
        title: youtubeChannelInfo.snippet?.title || "",
        icon: youtubeChannelInfo.snippet?.thumbnails?.default?.url || "",
        bannerExternalUrl:
          youtubeChannelInfo.brandingSettings?.image?.bannerExternalUrl || "",
        url: `https://www.youtube.com/channel/${youtubeChannelInfo.id}`,
        subscriberCount: parseInt(
          youtubeChannelInfo.statistics?.subscriberCount || "0",
          10
        ),
        callbackUrl: "",
      },
    },
  };

  const createdTalent = await createTalent(createTalentData);

  return redirect(`/app/talents/${createdTalent.id}`);
}
