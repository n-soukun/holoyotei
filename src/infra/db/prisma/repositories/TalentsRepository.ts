import {
    PrismaClient,
    Program as PrismaProgram,
    Talent as PrismaTalent,
    TalentGroup as PrismaTalentGroup,
    YouTubeChannel as PrismaYTChannel,
} from "@prisma/client";
import { Talent } from "@/core/entities/Talent";
import {
    ITalentsRepository,
    TalentsFindByIdOptions,
    TalentsFindManyOptions,
    TalentsRelationOptions,
} from "@/app/repositories/ITalentsRepository";
import { prismaOutputToProgram, programsFindManyOptionAdapter, programToPrismaInput } from "./ProgramsRepository";
import {
    prismaOutputToYTChannel,
    ytChannelsFindManyOptionAdapter,
    ytChannelToPrismaInput,
} from "./YTChannelsRepository";
import { toRelationalRequireQuery, toRelationalOptionalQuery, RelationalUpdateQuery } from "../utils";
import {
    prismaOutputToTalentGroup,
    talentGroupsFindManyOptionAdapter,
    talentGroupToPrismaInput,
} from "./TalentGroupsRepository";

export type PrismaTalentWithRelations = PrismaTalent & {
    ytChannels?: PrismaYTChannel[];
    programs?: PrismaProgram[];
    colaboPrograms?: PrismaProgram[];
    talentGroups?: PrismaTalentGroup[];
};

export function talentToPrismaInput(talent: Talent) {
    return {
        nameJp: talent.nameJp,
        nameEn: talent.nameEn,
        icon: talent.icon,
        birthday: talent.birthday,
        debut: talent.debut,
        youtubeSubscribers: talent.youtubeSubscribers,
        activeScore: talent.activeScore,
        isGraduated: talent.isGraduated,
        isGroup: talent.isGroup,
    };
}

export function prismaOutputToTalent(data: PrismaTalentWithRelations): Talent<"saved"> {
    return new Talent({
        id: data.id,
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
        nameJp: data.nameJp,
        nameEn: data.nameEn,
        icon: data.icon,
        birthday: data.birthday,
        debut: data.debut,
        youtubeSubscribers: data.youtubeSubscribers,
        activeScore: data.activeScore,
        isGraduated: data.isGraduated,
        isGroup: data.isGroup,
        ytChannels: data.ytChannels ? data.ytChannels.map((ytChannel) => prismaOutputToYTChannel(ytChannel)) : null,
        programs: data.programs ? data.programs.map((program) => prismaOutputToProgram(program)) : null,
        colaboPrograms: data.colaboPrograms
            ? data.colaboPrograms.map((program) => prismaOutputToProgram(program))
            : null,
        talentGroups: data.talentGroups
            ? data.talentGroups.map((talentGroup) => prismaOutputToTalentGroup(talentGroup))
            : null,
    });
}

export function talentsRelationOptionsAdapter(option: TalentsRelationOptions) {
    return {
        ytChannels:
            typeof option.ytChannels === "object"
                ? { ...ytChannelsFindManyOptionAdapter(option.ytChannels) }
                : option.ytChannels,
        programs:
            typeof option.programs === "object"
                ? { ...programsFindManyOptionAdapter(option.programs) }
                : option.programs,
        colaboPrograms:
            typeof option.colaboPrograms === "object"
                ? { ...programsFindManyOptionAdapter(option.colaboPrograms) }
                : option.colaboPrograms,
        talentGroups:
            typeof option.talentGroups === "object"
                ? { ...talentGroupsFindManyOptionAdapter(option.talentGroups) }
                : option.talentGroups,
    };
}

export function talentsFindManyOptionAdapter(option: TalentsFindManyOptions) {
    return {
        take: option.take,
        skip: option.skip,
        cursor: option.cursor ? { id: option.cursor } : undefined,
        where: {
            id: {
                equals: !Array.isArray(option.id) ? option.id : undefined,
                in: Array.isArray(option.id) ? option.id : undefined,
                notIn: option.excludeIds,
            },
            isGroup: option.isGroup,
            isGraduated: option.isGraduated,
            updatedAt: {
                gt: option.updatedAt?.gt,
                gte: option.updatedAt?.gte,
                lt: option.updatedAt?.lt,
                lte: option.updatedAt?.lte,
            },
        },
        orderBy: option.orderBy
            ? option.order && {
                  [option.orderBy]: option.order,
              }
            : undefined,
    };
}

export class TalentsRepository implements ITalentsRepository {
    private prisma: PrismaClient;

    constructor(prisma: PrismaClient) {
        this.prisma = prisma;
    }

    async findById(id: number, option?: TalentsFindByIdOptions): Promise<Talent<"saved"> | null> {
        const data = await this.prisma.talent.findUnique({
            where: { id },
            include: option ? talentsRelationOptionsAdapter(option) : undefined,
        });
        if (!data) return null;

        return prismaOutputToTalent(data);
    }

    async findMany(option: TalentsFindManyOptions): Promise<Talent<"saved">[]> {
        const data = await this.prisma.talent.findMany({
            ...talentsFindManyOptionAdapter(option),
            include: option ? talentsRelationOptionsAdapter(option) : undefined,
        });

        return data.map((talent) => prismaOutputToTalent(talent));
    }

    async save(talent: Talent<"unsaved"> | Talent<"saved">): Promise<Talent<"saved">> {
        let savedTalent;
        if (talent.isSaved()) {
            let programsQuery = undefined;
            if (talent.programs !== null) {
                const programs = await this.prisma.program.findMany({
                    where: { talentId: talent.id },
                });
                programsQuery = toRelationalOptionalQuery(programs, talent.programs, programToPrismaInput);
            }

            let colaboProgramsQuery = undefined;
            if (talent.colaboPrograms !== null) {
                const colaboPrograms = await this.prisma.program.findMany({
                    where: { colaboTalents: { some: { id: talent.id } } },
                });
                colaboProgramsQuery = toRelationalOptionalQuery(
                    colaboPrograms,
                    talent.colaboPrograms,
                    programToPrismaInput
                );
            }

            let ytChannelsQuery = undefined;
            if (talent.ytChannels !== null) {
                const ytChannels = await this.prisma.youTubeChannel.findMany({
                    where: { talentId: talent.id },
                });
                ytChannelsQuery = toRelationalOptionalQuery(ytChannels, talent.ytChannels, ytChannelToPrismaInput);
            }

            let talentGroupsQuery = undefined;
            if (talent.talentGroups !== null) {
                const talentGroups = await this.prisma.talentGroup.findMany({
                    where: { talents: { some: { id: talent.id } } },
                });
                talentGroupsQuery = toRelationalOptionalQuery(
                    talentGroups,
                    talent.talentGroups,
                    talentGroupToPrismaInput
                );
            }

            savedTalent = await this.prisma.talent.update({
                where: { id: talent.id },
                data: {
                    ...talentToPrismaInput(talent),
                    programs: programsQuery,
                    colaboPrograms: colaboProgramsQuery,
                    ytChannels: ytChannelsQuery,
                    talentGroups: talentGroupsQuery,
                },
                include: {
                    programs: talent.programs ? true : undefined,
                    colaboPrograms: talent.colaboPrograms ? true : undefined,
                    ytChannels: talent.ytChannels ? true : undefined,
                    talentGroups: talent.talentGroups ? true : undefined,
                },
            });
        } else {
            savedTalent = await this.prisma.talent.create({
                data: {
                    ...talentToPrismaInput(talent),
                    programs: talent.programs
                        ? toRelationalRequireQuery(talent.programs, programToPrismaInput)
                        : undefined,
                    ytChannels: talent.ytChannels
                        ? toRelationalRequireQuery(talent.ytChannels, ytChannelToPrismaInput)
                        : undefined,
                    talentGroups: talent.talentGroups
                        ? toRelationalRequireQuery(talent.talentGroups, talentGroupToPrismaInput)
                        : undefined,
                },
                include: {
                    programs: talent.programs ? true : undefined,
                    colaboPrograms: talent.colaboPrograms ? true : undefined,
                    ytChannels: talent.ytChannels ? true : undefined,
                    talentGroups: talent.talentGroups ? true : undefined,
                },
            });
        }
        return prismaOutputToTalent(savedTalent);
    }

    async delete(id: number): Promise<void> {
        await this.prisma.talent.delete({
            where: { id },
        });
    }
}
