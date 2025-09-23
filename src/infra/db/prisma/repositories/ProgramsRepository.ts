import { Prisma, PrismaClient, Program as PrismaProgram, Talent as PrismaTalent } from "@prisma/client";
import {
    IProgramsRepository,
    ProgramsFindByIdOptions,
    ProgramsFindManyOptions,
    ProgramsRelationOptions,
} from "@/app/repositories/IProgramsRepository";
import { Program } from "@/core/entities/Program";
import { StreamingPlatform } from "@/core/enums/program/StreamingPlatform";
import { prismaOutputToTalent, talentsFindManyOptionAdapter, talentToPrismaInput } from "./TalentsRepository";
import { toOneRelationalRequireQuery, toRelationalRequireQuery, toRelationalOptionalQuery } from "../utils";

type PrismaProgramWithRelations = PrismaProgram & { talent?: PrismaTalent | null; colaboTalents?: PrismaTalent[] };

export function programToPrismaInput(program: Program): Prisma.ProgramCreateInput {
    return {
        videoId: program.videoId,
        title: program.title,
        description: program.description.value,
        url: program.url,
        thumbnail: program.thumbnail,
        status: program.status,
        platform: program.platform,
        scheduledStartTime: program.scheduledStartTime,
        scheduledEndTime: program.scheduledEndTime,
        actualStartTime: program.actualStartTime,
        actualEndTime: program.actualEndTime,
        concurrentViewers: program.concurrentViewers,
        viewCount: program.viewCount,
        duration: program.duration,
    };
}

export function prismaOutputToProgram(data: PrismaProgramWithRelations): Program<"saved"> {
    return new Program({
        id: data.id,
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
        videoId: data.videoId,
        title: data.title,
        description: data.description,
        url: data.url,
        thumbnail: data.thumbnail,
        status: data.status,
        platform: data.platform as StreamingPlatform,
        scheduledStartTime: data.scheduledStartTime,
        scheduledEndTime: data.scheduledEndTime,
        actualStartTime: data.actualStartTime,
        actualEndTime: data.actualEndTime,
        concurrentViewers: data.concurrentViewers,
        viewCount: data.viewCount,
        duration: data.duration,
        talentId: data.talentId,
        talent: data.talent ? prismaOutputToTalent(data.talent) : null,
        colaboTalents: data.colaboTalents ? data.colaboTalents.map(prismaOutputToTalent) : null,
    });
}

export function programsRelationOptionsAdapter(option: ProgramsRelationOptions) {
    return {
        talent: option.talent ? true : undefined,
        colaboTalents:
            typeof option.colaboTalents === "object"
                ? { ...talentsFindManyOptionAdapter(option.colaboTalents) }
                : option.colaboTalents,
    };
}

export function programsFindManyOptionAdapter(option: ProgramsFindManyOptions) {
    return {
        take: option.take,
        skip: option.skip,
        cursor: option.cursor ? { id: option.cursor } : undefined,
        where: {
            status: Array.isArray(option.status) ? { in: option.status } : option.status,
            scheduledStartTime: {
                lte: option.scheduledStartTime?.lte,
                gte: option.scheduledStartTime?.gte,
                lt: option.scheduledStartTime?.lt,
                gt: option.scheduledStartTime?.gt,
            },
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

export class ProgramsRepository implements IProgramsRepository {
    private prisma: PrismaClient;

    constructor(prisma: PrismaClient) {
        this.prisma = prisma;
    }

    async findById(id: number, option?: ProgramsFindByIdOptions): Promise<Program<"saved"> | null> {
        const data = await this.prisma.program.findUnique({
            where: { id },
            include: option ? programsRelationOptionsAdapter(option) : undefined,
        });
        if (!data) return null;

        return prismaOutputToProgram(data);
    }

    async findByVideoId(videoId: string, option?: ProgramsFindByIdOptions): Promise<Program<"saved"> | null> {
        const data = await this.prisma.program.findUnique({
            where: { videoId: videoId },
            include: option ? programsRelationOptionsAdapter(option) : undefined,
        });
        if (!data) return null;

        return prismaOutputToProgram(data);
    }

    async findMany(option: ProgramsFindManyOptions): Promise<Program<"saved">[]> {
        const data = await this.prisma.program.findMany({
            ...programsFindManyOptionAdapter(option),
            include: programsRelationOptionsAdapter(option),
        });
        return data.map((program) => prismaOutputToProgram(program));
    }

    async save(program: Program<"unsaved"> | Program<"saved">): Promise<Program<"saved">> {
        if (program.isSaved()) {
            let colaboTalentsQuery = undefined;
            if (program.colaboTalents) {
                const colaboTalents = await this.prisma.talent.findMany({
                    where: { colaboPrograms: { some: { id: program.id } } },
                });
                colaboTalentsQuery = program.colaboTalents
                    ? toRelationalOptionalQuery(colaboTalents, program.colaboTalents, talentToPrismaInput)
                    : undefined;
            }

            let talentQuery = undefined;
            if (program.talent) {
                talentQuery = program.talent
                    ? toOneRelationalRequireQuery(program.talent, talentToPrismaInput)
                    : undefined;
            }

            const newData = await this.prisma.program.update({
                where: { id: program.id },
                data: {
                    ...programToPrismaInput(program),
                    talent: talentQuery,
                    colaboTalents: colaboTalentsQuery,
                },
                include: {
                    talent: program.talent ? true : undefined,
                    colaboTalents: program.colaboTalents ? true : undefined,
                },
            });

            return prismaOutputToProgram(newData);
        } else {
            const newData = await this.prisma.program.create({
                data: {
                    ...programToPrismaInput(program),
                    talent: toOneRelationalRequireQuery(program.talent, talentToPrismaInput),
                    colaboTalents: program.colaboTalents
                        ? toRelationalRequireQuery(program.colaboTalents, talentToPrismaInput)
                        : undefined,
                },
                include: {
                    talent: program.talent ? true : undefined,
                    colaboTalents: program.colaboTalents ? true : undefined,
                },
            });
            program.save({ id: newData.id, createdAt: newData.createdAt, updatedAt: newData.updatedAt });
            return prismaOutputToProgram(newData);
        }
    }

    async delete(id: number): Promise<void> {
        await this.prisma.program.delete({
            where: { id },
        });
    }

    async count(options: ProgramsFindManyOptions): Promise<number> {
        return this.prisma.program.count({
            where: {
                status: Array.isArray(options.status) ? { in: options.status } : options.status,
                scheduledStartTime: {
                    lte: options.scheduledStartTime?.lte,
                    gte: options.scheduledStartTime?.gte,
                    lt: options.scheduledStartTime?.lt,
                    gt: options.scheduledStartTime?.gt,
                },
                updatedAt: {
                    gt: options.updatedAt?.gt,
                    gte: options.updatedAt?.gte,
                    lt: options.updatedAt?.lt,
                    lte: options.updatedAt?.lte,
                },
            },
        });
    }
}
