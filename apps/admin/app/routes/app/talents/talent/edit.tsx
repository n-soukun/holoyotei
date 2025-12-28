import { redirect, useSubmit } from "react-router";
import type { Prisma } from "@holoyotei/db";

import type { Route } from "./+types/edit";

import { TalentForm, formSchema } from "../form";
import type z from "zod";

export const handle = {
  breadcrumb: "タレント新規作成",
};

export async function loader({ params }: Route.LoaderArgs) {
  const { findTalentById } = await import("~/services/talents.server");
  const talentId = Number(params.talentId);
  const talent = await findTalentById(talentId);
  if (!talent) {
    throw new Response("Not Found", { status: 404 });
  }
  return { talent };
}

export default async function TalentEditPage({
  loaderData,
}: Route.ComponentProps) {
  const defaultValues = {
    nameJp: loaderData.talent.nameJp,
    nameEn: loaderData.talent.nameEn,
    birthday: loaderData.talent.birthday.toISOString().split("T")[0],
    debut: loaderData.talent.debut.toISOString().split("T")[0],
    youtubeChannelUrl: loaderData.talent.youtubeChannelUrl ?? undefined,
    isGraduated: loaderData.talent.isGraduated,
    isGroup: loaderData.talent.isGroup,
  };

  const submit = useSubmit();

  const handleEdit = async (data: z.infer<typeof formSchema>) => {
    await submit(
      { data: JSON.stringify(data) },
      {
        method: "post",
        action: `/app/talents/${loaderData.talent.id}/edit`,
      }
    );
  };

  return (
    <div>
      <div className="py-8 px-4 ">
        <div className="container mx-auto">
          <h3 className=" font-medium mb-4">基本情報の編集</h3>
          <TalentForm defaultValues={defaultValues} onSubmit={handleEdit} />
        </div>
      </div>
    </div>
  );
}

export async function action({ params, request }: Route.ActionArgs) {
  const { fetchYTChannelFromURL } = await import("~/services/youtube.server");
  const { updateTalent } = await import("~/services/talents.server");

  const talentId = Number(params.talentId);

  const formData = await request.formData();
  const json = JSON.parse(formData.get("data") as string);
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

  const createTalentData: Prisma.TalentUpdateInput = {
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

  const createdTalent = await updateTalent(talentId, createTalentData);

  return redirect(`/app/talents/${createdTalent.id}`);
}
