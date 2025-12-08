import { prisma } from "~/lib/prisma";
import type { Prisma } from "@holoyotei/db";
import type {
  ColumnFiltersState,
  PaginationState,
  SortingState,
} from "@tanstack/react-table";

export async function findAllPrograms() {
  return prisma.program.findMany({
    orderBy: {
      scheduledStartTime: "asc",
    },
  });
}

export interface findManyProgramsParams {
  pagination: PaginationState;
  columnFilters: ColumnFiltersState;
  sorting: SortingState;
}

const defaultFindManyProgramsParams: findManyProgramsParams = {
  pagination: { pageIndex: 0, pageSize: 10 },
  columnFilters: [],
  sorting: [],
};

function buildProgramWhereClause(
  columnFilters: ColumnFiltersState
): Prisma.ProgramWhereInput {
  return {
    AND: columnFilters.map((filter) => {
      if (filter.id === "title") {
        return {
          title: {
            contains: String(filter.value),
            mode: "insensitive",
          },
        };
      } else if (filter.id === "status") {
        return {
          status: parseInt(String(filter.value), 10),
        };
      }
      return {};
    }),
  };
}

function buildProgramOrderByClause(
  sorting: SortingState
): Prisma.Enumerable<Prisma.ProgramOrderByWithRelationInput> | undefined {
  if (sorting.length === 0) {
    return undefined;
  }
  return sorting.map((sort) => {
    return {
      [sort.id]: sort.desc ? "desc" : "asc",
    };
  });
}

export async function findManyPrograms(
  params: Partial<findManyProgramsParams>
) {
  const { pagination, columnFilters, sorting } = {
    ...defaultFindManyProgramsParams,
    ...params,
  };
  const programs = await prisma.program.findMany({
    where: buildProgramWhereClause(columnFilters),
    skip: pagination.pageIndex * pagination.pageSize,
    take: pagination.pageSize,
    orderBy: buildProgramOrderByClause(sorting),
  });
  const count = await prisma.program.count({
    where: buildProgramWhereClause(columnFilters),
  });
  return {
    programs,
    count,
  };
}

export async function findProgramsByTalentId(
  talentId: number,
  params: Partial<findManyProgramsParams>
) {
  const { pagination, columnFilters, sorting } = {
    ...defaultFindManyProgramsParams,
    ...params,
  };
  const programs = await prisma.program.findMany({
    where: { talentId, ...buildProgramWhereClause(columnFilters) },
    skip: pagination.pageIndex * pagination.pageSize,
    take: pagination.pageSize,
    orderBy: buildProgramOrderByClause(sorting),
  });
  const count = await prisma.program.count({
    where: { talentId, ...buildProgramWhereClause(columnFilters) },
  });
  return {
    programs,
    count,
  };
}

export async function findColaboProgramsByTalentId(
  talentId: number,
  params: Partial<findManyProgramsParams>
) {
  const { pagination, columnFilters, sorting } = {
    ...defaultFindManyProgramsParams,
    ...params,
  };
  const programs = await prisma.program.findMany({
    where: {
      colaboTalents: { some: { id: talentId } },
      ...buildProgramWhereClause(columnFilters),
    },
    skip: pagination.pageIndex * pagination.pageSize,
    take: pagination.pageSize,
    orderBy: buildProgramOrderByClause(sorting),
  });
  const count = await prisma.program.count({
    where: {
      colaboTalents: { some: { id: talentId } },
      ...buildProgramWhereClause(columnFilters),
    },
  });
  return {
    programs,
    count,
  };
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
