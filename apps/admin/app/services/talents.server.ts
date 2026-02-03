import type { Prisma } from "@holoyotei/db";
import type {
  ColumnFiltersState,
  PaginationState,
} from "@tanstack/react-table";
import { prisma } from "~/lib/prisma";

export function findAllTalents() {
  return prisma.talent.findMany({
    orderBy: {
      id: "asc",
    },
  });
}

export interface findManyTalentsParams {
  pagination: PaginationState;
  columnFilters: ColumnFiltersState;
}

function buildTalentWhereClause(
  columnFilters: ColumnFiltersState
): Prisma.TalentWhereInput {
  return {
    AND: columnFilters.map((filter) => {
      if (filter.id === "nameJp") {
        return {
          nameJp: {
            contains: String(filter.value),
            mode: "insensitive",
          },
        };
      }
      return {};
    }),
  };
}

export async function findManyTalents({
  pagination,
  columnFilters,
}: findManyTalentsParams) {
  const talents = await prisma.talent.findMany({
    where: buildTalentWhereClause(columnFilters),
    skip: pagination.pageIndex * pagination.pageSize,
    take: pagination.pageSize,
    orderBy: {
      id: "asc",
    },
  });

  const count = await prisma.talent.count({
    where: buildTalentWhereClause(columnFilters),
  });

  return {
    talents,
    count,
  };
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

export async function findColaboTalentsByProgramId(
  programId: number,
  { pagination, columnFilters }: findManyTalentsParams
) {
  const talents = await prisma.talent.findMany({
    where: {
      colaboPrograms: {
        some: { id: programId },
      },
      ...buildTalentWhereClause(columnFilters),
    },
    skip: pagination.pageIndex * pagination.pageSize,
    take: pagination.pageSize,
    orderBy: {
      id: "asc",
    },
  });
  const count = await prisma.talent.count({
    where: {
      colaboPrograms: {
        some: { id: programId },
      },
      ...buildTalentWhereClause(columnFilters),
    },
  });
  return {
    talents,
    count,
  };
}

export async function createExportDataForHoloRelationMap() {
  const talents = await prisma.talent.findMany({
    where: {
      isGroup: false,
    },
    orderBy: { id: "asc" },
    include: {
      ytChannels: {
        where: {
          platform: "YouTube",
        },
        orderBy: {
          subscriberCount: "desc",
        },
      },
      talentGroups: true,
    },
  });

  return talents.map((talent) => ({
    channelId: talent.ytChannels[0]?.channelId || "",
    customUrl: talent.ytChannels[0]?.customUrl || "",
    uploadPlaylistId: talent.ytChannels[0]?.channelId
      ? talent.ytChannels[0]?.channelId.replace(/^UC/, "UU")
      : "",
    icon: talent.icon,
    name: talent.nameJp,
    groups: talent.talentGroups.map((group) => group.name),
  }));
}
