import { PrismaClient, Talent as PrismaTalent, TalentGroup as PrismaTalentGroup } from "@prisma/client";
import { toRelationalRequireQuery, toRelationalOptionalQuery } from "../utils";
import { TalentGroup } from "@/core/entities/TalentGroup";
import {
    ITalentGroupsRepository,
    TalentGroupsFindByIdOptions,
    TalentGroupsFindManyOptions,
    TalentGroupsRelationOptions,
} from "@/app/repositories/ITalentGroupsRepository";
import { prismaOutputToTalent, talentsFindManyOptionAdapter, talentToPrismaInput } from "./TalentsRepository";

export type PrismaTalentGroupWithRelations = PrismaTalentGroup & {
    talents?: PrismaTalent[];
};

export function talentGroupToPrismaInput(talentGroup: TalentGroup) {
    return {
        name: talentGroup.name,
        icon: talentGroup.icon,
    };
}

export function prismaOutputToTalentGroup(data: PrismaTalentGroupWithRelations): TalentGroup<"saved"> {
    return new TalentGroup({
        id: data.id,
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
        name: data.name,
        icon: data.icon,
        talents: data.talents ? data.talents.map((talent) => prismaOutputToTalent(talent)) : null,
    });
}

export function talentGroupsRelationOptionsAdapter(option: TalentGroupsRelationOptions) {
    return {
        talents:
            typeof option.talents === "object" ? { ...talentsFindManyOptionAdapter(option.talents) } : option.talents,
    };
}

export function talentGroupsFindManyOptionAdapter(option: TalentGroupsFindManyOptions) {
    return {
        take: option.take,
        skip: option.skip,
        cursor: option.cursor ? { id: option.cursor } : undefined,
    };
}

export class TalentGroupsRepository implements ITalentGroupsRepository {
    private prisma: PrismaClient;

    constructor(prisma: PrismaClient) {
        this.prisma = prisma;
    }

    async findById(id: number, option?: TalentGroupsFindByIdOptions): Promise<TalentGroup<"saved"> | null> {
        const data = await this.prisma.talentGroup.findUnique({
            where: { id },
            include: option ? talentGroupsRelationOptionsAdapter(option) : undefined,
        });
        if (!data) return null;

        return prismaOutputToTalentGroup(data);
    }

    async findMany(option: TalentGroupsFindManyOptions): Promise<TalentGroup<"saved">[]> {
        const data = await this.prisma.talentGroup.findMany({
            ...talentGroupsFindManyOptionAdapter(option),
            include: option ? talentGroupsRelationOptionsAdapter(option) : undefined,
        });

        return data.map((talent) => prismaOutputToTalentGroup(talent));
    }

    async save(talentGroup: TalentGroup<"unsaved"> | TalentGroup<"saved">): Promise<TalentGroup<"saved">> {
        if (talentGroup.isSaved()) {
            let talentsQuery = undefined;
            if (talentGroup.talents) {
                const talents = await this.prisma.talent.findMany({
                    where: { talentGroups: { some: { id: talentGroup.id } } },
                });
                talentsQuery = toRelationalOptionalQuery(talents, talentGroup.talents, talentToPrismaInput);
            }

            const newData = await this.prisma.talentGroup.update({
                where: { id: talentGroup.id },
                data: {
                    ...talentGroupToPrismaInput(talentGroup),
                    talents: talentsQuery,
                },
                include: {
                    talents: talentsQuery ? true : undefined,
                },
            });

            return prismaOutputToTalentGroup(newData);
        } else {
            const newData = await this.prisma.talentGroup.create({
                data: {
                    ...talentGroupToPrismaInput(talentGroup),
                    talents: talentGroup.talents
                        ? toRelationalRequireQuery(talentGroup.talents, talentToPrismaInput)
                        : undefined,
                },
                include: {
                    talents: talentGroup.talents ? true : undefined,
                },
            });

            return prismaOutputToTalentGroup(newData);
        }
    }

    async delete(id: number): Promise<void> {
        await this.prisma.talent.delete({
            where: { id },
        });
    }
}
