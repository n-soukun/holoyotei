import { prisma } from "~/lib/prisma";
import type { Prisma } from "@holoyotei/db";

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

export async function findProgramById(programId: number) {
  return prisma.program.findUnique({
    where: { id: programId },
    include: {
      colaboTalents: true,
      talent: true,
    },
  });
}

export async function updateProgram(
  programId: number,
  data: Prisma.ProgramUpdateInput
) {
  return prisma.program.update({
    where: { id: programId },
    data,
  });
}

export async function deleteProgram(programId: number) {
  const program = await prisma.program.delete({
    where: { id: programId },
  });

  await prisma.webPushTopic.deleteMany({
    where: { topic: `program-${program.platform}_${programId}` },
  });
}
