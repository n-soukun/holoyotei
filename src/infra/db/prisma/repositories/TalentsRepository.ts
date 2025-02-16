import {
    PrismaClient,
    Program as PrismaProgram,
    Talent as PrismaTalent,
    TalentGroup as PrismaTalentGroup,
    YouTubeChannel as PrismaYTChannel,
} from "../generated/client";
import { Talent } from "@/core/entities/Talent";
import { EntityType } from "@/core/base/Entity";
import { ITalentsRepository, TalentsFindManyOptions } from "@/app/repositories/ITalentsRepository";
import { YouTubeChannel } from "@/core/entities/YouTubeChannel";
import { prismaOutputToProgram, programsFindManyOptionAdapter, programToPrismaInput } from "./ProgramsRepository";
import { ytChannelToPrismaInput } from "./YTChannelsRepository";
import { toRelationalCreateQuery, toRelationalUpdateQuery } from "../utils";
import { prismaOutputToTalentGroup, talentGroupToPrismaInput } from "./TalentGroupsRepository";

export function talentToPrismaInput(talent: Talent) {
    return {
        nameJp: talent.nameJp,
        nameEn: talent.nameEn,
        icon: talent.icon,
        birthday: talent.birthday,
        debut: talent.debut,
        youtubeSubscribers: talent.youtubeSubscribers,
        isGraduated: talent.isGraduated,
        isGroup: talent.isGroup,
    };
}

export function prismaOutputToTalent(data: PrismaTalent): Talent<"saved", EntityType> {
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
        isGraduated: data.isGraduated,
        isGroup: data.isGroup,
    });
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

    async findById<Type extends EntityType = "normal">(id: number, type?: Type): Promise<Talent<"saved", Type> | null> {
        const data = await this.prisma.talent.findUnique({
            where: { id },
            include: {
                ytChannels: type === "relation",
                programs: type === "relation",
            },
        });
        if (!data) return null;

        return this.prismaToEntity<Type>(data);
    }

    async findMany<Type extends EntityType = "normal">(
        option: TalentsFindManyOptions,
        type?: Type
    ): Promise<Talent<"saved", Type>[]> {
        const data = await this.prisma.talent.findMany({
            ...talentsFindManyOptionAdapter(option),
            include: {
                programs:
                    type === "relation"
                        ? option.programs
                            ? programsFindManyOptionAdapter(option.programs)
                            : true
                        : undefined,
                ytChannels: type === "relation",
                talentGroups: type === "relation",
            },
        });

        return data.map((talent) => this.prismaToEntity<Type>(talent));
    }

    async save<Type extends EntityType = "normal">(talent: Talent<any, Type>): Promise<Talent<"saved", Type>> {
        const isRelational = talent.isRelational();

        if (talent.isSaved()) {
            const savedTalent = talent as Talent<"saved", Type>;

            let programsQuery = undefined;
            let ytChannelsQuery = undefined;
            let talentGroupsQuery = undefined;
            if (isRelational) {
                const programs = await this.prisma.program.findMany({
                    where: { talents: { some: { id: savedTalent.id } } },
                });
                const ytChannels = await this.prisma.youTubeChannel.findMany({
                    where: { talentId: savedTalent.id },
                });
                const talentGroups = await this.prisma.talentGroup.findMany({
                    where: { talents: { some: { id: savedTalent.id } } },
                });
                ytChannelsQuery = toRelationalUpdateQuery(ytChannels, talent.ytChannels, ytChannelToPrismaInput);
                programsQuery = toRelationalUpdateQuery(programs, talent.programs, programToPrismaInput);
                talentGroupsQuery = toRelationalUpdateQuery(
                    talentGroups,
                    talent.talentGroups,
                    talentGroupToPrismaInput
                );
            }

            const newData = await this.prisma.talent.update({
                where: { id: savedTalent.id },
                data: {
                    ...talentToPrismaInput(talent),
                    programs: programsQuery,
                    ytChannels: ytChannelsQuery,
                    talentGroups: talentGroupsQuery,
                },
                include: {
                    programs: isRelational,
                    ytChannels: isRelational,
                    talentGroups: isRelational,
                },
            });

            return this.prismaToEntity<Type>(newData);
        } else {
            const unsavedTalent = talent as Talent<"unsaved", Type>;
            const newData = await this.prisma.talent.create({
                data: {
                    ...talentToPrismaInput(talent),
                    programs: unsavedTalent.programs
                        ? toRelationalCreateQuery(unsavedTalent.programs, programToPrismaInput)
                        : undefined,
                    ytChannels: unsavedTalent.ytChannels
                        ? toRelationalCreateQuery(unsavedTalent.ytChannels, ytChannelToPrismaInput)
                        : undefined,
                    talentGroups: unsavedTalent.talentGroups
                        ? toRelationalCreateQuery(unsavedTalent.talentGroups, talentGroupToPrismaInput)
                        : undefined,
                },
                include: {
                    ytChannels: isRelational,
                },
            });

            return this.prismaToEntity<Type>(newData);
        }
    }

    async delete(id: number): Promise<void> {
        await this.prisma.talent.delete({
            where: { id },
        });
    }

    private prismaToEntity<Type extends EntityType = "normal">(
        data:
            | PrismaTalent
            | (PrismaTalent & {
                  ytChannels: PrismaYTChannel[];
                  programs: PrismaProgram[];
                  talentGroups: PrismaTalentGroup[];
              })
    ): Talent<"saved", Type> {
        const talent = prismaOutputToTalent(data);

        if ("ytChannels" in data && "programs" in data && "talentGroups" in data) {
            return talent.update({
                ytChannels: data.ytChannels.map((ytChannel) => new YouTubeChannel(ytChannel)),
                programs: data.programs.map((program) => prismaOutputToProgram(program)),
                talentGroups: data.talentGroups.map((talentGroup) => prismaOutputToTalentGroup(talentGroup)),
            });
        }

        return talent;
    }
}
