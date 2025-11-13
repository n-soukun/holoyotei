import { prisma } from "~/lib/prisma";

export async function findProgramsByTalentId(talentId: number) {
  return prisma.program.findMany({
    where: { talentId },
    orderBy: {
      scheduledStartTime: "asc",
    },
  });
}

export async function findColabooProgramsByTalentId(talentId: number) {
  return prisma.program.findMany({
    where: { colaboTalents: { some: { id: talentId } } },
    orderBy: {
      scheduledStartTime: "asc",
    },
  });
}

export async function findAllPrograms() {
  return prisma.program.findMany({
    orderBy: {
      scheduledStartTime: "asc",
    },
  });
}
