import type { Prisma } from "@holoyotei/db";
import { prisma } from "~/lib/prisma";

export function findAllTalents() {
  return prisma.talent.findMany({
    orderBy: {
      id: "asc",
    },
  });
}

export async function createTalent(data: Prisma.TalentCreateInput) {
  const talent = await prisma.talent.create({
    data,
  });

  // トピックの作成
  await prisma.webPushTopic.create({
    data: {
      talent: {
        connect: { id: talent.id },
      },
      topic: `talent-${talent.id}`,
    },
  });

  return talent;
}

export async function updateTalent(
  talentId: number,
  data: Prisma.TalentUpdateInput
) {
  return prisma.talent.update({
    where: { id: talentId },
    data,
  });
}

export async function findTalentById(talentId: number) {
  return prisma.talent.findUnique({
    where: { id: talentId },
  });
}

export async function deleteTalent(talentId: number) {
  await prisma.talent.delete({
    where: { id: talentId },
  });
  await prisma.webPushTopic.deleteMany({
    where: { topic: `talent-${talentId}` },
  });
}
