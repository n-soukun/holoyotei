import { Prisma, PrismaClient, Program as PrismaProgram, Talent as PrismaTalent } from "../generated/client";
import { IProgramsRepository, ProgramsFindManyOptions } from "@/app/repositories/IProgramsRepository";
import { Program } from "@/core/entities/Program";
import { EntityType } from "@/core/base/Entity";
import { StreamingPlatform } from "@/core/enums/program/StreamingPlatform";
import { prismaOutputToTalent, talentToPrismaInput } from "./TalentsRepository";
import { toOneRelationalRequireQuery, toRelationalRequireQuery, toRelationalOptionalQuery } from "../utils";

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

export function prismaOutputToProgram(data: PrismaProgram): Program<"saved", EntityType> {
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
    });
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

    async findById<Type extends EntityType = "normal">(
        id: number,
        type?: Type
    ): Promise<Program<"saved", Type> | null> {
        const data = await this.prisma.program.findUnique({
            where: { id },
            include: {
                talent: type === "relation",
                colaboTalents: type === "relation",
            },
        });
        if (!data) return null;

        return this.prismaToEntity<Type>(data);
    }

    async findByVideoId<Type extends EntityType = "normal">(
        videoId: string,
        type?: Type
    ): Promise<Program<"saved", Type> | null> {
        const data = await this.prisma.program.findUnique({
            where: { videoId: videoId },
            include: {
                talent: type === "relation",
                colaboTalents: type === "relation",
            },
        });
        if (!data) return null;

        return this.prismaToEntity<Type>(data);
    }

    async findMany<Type extends EntityType = "normal">(
        option: ProgramsFindManyOptions,
        type?: Type
    ): Promise<Program<"saved", Type>[]> {
        const data = await this.prisma.program.findMany({
            ...programsFindManyOptionAdapter(option),
            include: {
                talent: type === "relation",
                colaboTalents: type === "relation",
            },
        });
        return data.map((program) => this.prismaToEntity<Type>(program));
    }

    async findLiveAndSoonPrograms<Type extends EntityType = "normal">(type?: Type): Promise<Program<"saved", Type>[]> {
        // 配信中ともうすぐ配信の番組を取得
        // 配信中の番組が50件未満の場合、もうすぐ配信の番組を取得して補完する

        // 配信中の(開始時間を過ぎている)番組を取得
        const data = await this.prisma.program.findMany({
            where: {
                scheduledStartTime: {
                    lte: new Date(),
                },
                actualEndTime: {
                    equals: null,
                },
            },
            include: {
                talent: type === "relation",
                colaboTalents: type === "relation",
            },
            orderBy: {
                scheduledStartTime: "asc",
            },
        });

        if (data.length < 50) {
            // 開始時間が近い番組を取得
            const soonData = await this.prisma.program.findMany({
                where: {
                    scheduledStartTime: {
                        gt: new Date(),
                    },
                    actualEndTime: {
                        equals: null,
                    },
                },
                include: {
                    talent: type === "relation",
                    colaboTalents: type === "relation",
                },
                orderBy: {
                    scheduledStartTime: "asc",
                },
                take: 50 - data.length,
            });

            data.push(...soonData);
        }

        return data.map((program) => this.prismaToEntity<Type>(program));
    }

    async save<Type extends EntityType = "normal">(program: Program<any, Type>): Promise<Program<"saved", Type>> {
        const isRelational = program.isRelational();

        if (program.isSaved()) {
            const savedProgram = program as Program<"saved", Type>;

            let talentQuery = undefined;
            let colaboTalentsQuery = undefined;
            if (isRelational) {
                const colaboTalents = await this.prisma.talent.findMany({
                    where: { colaboPrograms: { some: { id: savedProgram.id } } },
                });

                talentQuery = program.talent
                    ? toOneRelationalRequireQuery(program.talent, talentToPrismaInput)
                    : undefined;
                colaboTalentsQuery = program.colaboTalents
                    ? toRelationalOptionalQuery(colaboTalents, program.colaboTalents, talentToPrismaInput)
                    : undefined;
            }
            const newData = await this.prisma.program.update({
                where: { id: savedProgram.id },
                data: {
                    ...programToPrismaInput(program),
                    talent: talentQuery,
                    colaboTalents: colaboTalentsQuery,
                },
                include: {
                    talent: isRelational,
                },
            });

            return this.prismaToEntity<Type>(newData);
        } else {
            const unsavedProgram = program as Program<"unsaved", Type>;
            const newData = await this.prisma.program.create({
                data: {
                    ...programToPrismaInput(program),
                    talent: toOneRelationalRequireQuery(unsavedProgram.talent, talentToPrismaInput),
                    colaboTalents: unsavedProgram.colaboTalents
                        ? toRelationalRequireQuery(unsavedProgram.colaboTalents, talentToPrismaInput)
                        : undefined,
                },
                include: {
                    talent: isRelational,
                    colaboTalents: isRelational,
                },
            });
            unsavedProgram.save({ id: newData.id, createdAt: newData.createdAt, updatedAt: newData.updatedAt });
            return this.prismaToEntity<Type>(newData);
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

    private prismaToEntity<Type extends EntityType = "normal">(
        data: PrismaProgram | (PrismaProgram & { talent: PrismaTalent; colaboTalents: PrismaTalent[] })
    ): Program<"saved", Type> {
        const program = prismaOutputToProgram(data);

        if ("talent" in data && "colaboTalents" in data) {
            return program.update({
                talent: prismaOutputToTalent(data.talent),
                colaboTalents: data.colaboTalents.map((talent) => prismaOutputToTalent(talent)),
            });
        }

        return program;
    }
}
