import { PrismaClient, Talent as PrismaTalent, TalentGroup as PrismaTalentGroup } from "../generated/client";
import { EntityType } from "@/core/base/Entity";
import { toRelationalRequireQuery, toRelationalOptionalQuery } from "../utils";
import { TalentGroup } from "@/core/entities/TalentGroup";
import { ITalentGroupsRepository, TalentGroupsFindManyOptions } from "@/app/repositories/ITalentGroupsRepository";
import { prismaOutputToTalent, talentToPrismaInput } from "./TalentsRepository";

export function talentGroupToPrismaInput(talentGroup: TalentGroup) {
    return {
        name: talentGroup.name,
        icon: talentGroup.icon,
    };
}

export function prismaOutputToTalentGroup(data: PrismaTalentGroup): TalentGroup<"saved", EntityType> {
    return new TalentGroup({
        id: data.id,
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
        name: data.name,
        icon: data.icon,
    });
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

    async findById<Type extends EntityType = "normal">(
        id: number,
        type?: Type
    ): Promise<TalentGroup<"saved", Type> | null> {
        const data = await this.prisma.talentGroup.findUnique({
            where: { id },
            include: {
                talents: type === "relation",
            },
        });
        if (!data) return null;

        return this.prismaToEntity<Type>(data);
    }

    async findMany<Type extends EntityType = "normal">(
        option: TalentGroupsFindManyOptions,
        type?: Type
    ): Promise<TalentGroup<"saved", Type>[]> {
        const data = await this.prisma.talentGroup.findMany({
            ...talentGroupsFindManyOptionAdapter(option),
            include: {
                talents: type === "relation",
            },
        });

        return data.map((talent) => this.prismaToEntity<Type>(talent));
    }

    async save<Type extends EntityType = "normal">(
        talentGroup: TalentGroup<any, Type>
    ): Promise<TalentGroup<"saved", Type>> {
        const isRelational = talentGroup.isRelational();

        if (talentGroup.isSaved()) {
            const savedTalentGroup = talentGroup as TalentGroup<"saved", Type>;

            let talentsQuery = undefined;
            if (isRelational) {
                const talents = await this.prisma.talent.findMany({
                    where: { talentGroups: { some: { id: savedTalentGroup.id } } },
                });
                talentsQuery = toRelationalOptionalQuery(talents, talentGroup.talents, talentToPrismaInput);
            }

            const newData = await this.prisma.talentGroup.update({
                where: { id: savedTalentGroup.id },
                data: {
                    ...talentGroupToPrismaInput(talentGroup),
                    talents: talentsQuery,
                },
                include: {
                    talents: isRelational,
                },
            });

            return this.prismaToEntity<Type>(newData);
        } else {
            const unsavedTalentGroup = talentGroup as TalentGroup<"unsaved", Type>;
            const newData = await this.prisma.talentGroup.create({
                data: {
                    ...talentGroupToPrismaInput(talentGroup),
                    talents: unsavedTalentGroup.talents
                        ? toRelationalRequireQuery(unsavedTalentGroup.talents, talentToPrismaInput)
                        : undefined,
                },
                include: {
                    talents: isRelational,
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
        data: PrismaTalentGroup | (PrismaTalentGroup & { talents: PrismaTalent[] })
    ): TalentGroup<"saved", Type> {
        const talentGroup = prismaOutputToTalentGroup(data);

        if ("talents" in data) {
            return talentGroup.update({
                talents: data.talents.map((talent) => prismaOutputToTalent(talent)),
            });
        }

        return talentGroup;
    }
}
