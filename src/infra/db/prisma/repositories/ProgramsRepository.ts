import { PrismaClient, Program as PrismaProgram, Talent as PrismaTalent } from "../generated/client";
import { IProgramsRepository, ProgramsFindManyOptions } from "@/app/repositories/IProgramsRepository";
import { Program } from "@/core/entities/Program";
import { EntityType } from "@/core/base/Entity";
import { StreamingPlatform } from "@/core/enums/program/StreamingPlatform";
import { prismaOutputToTalent, talentToPrismaInput } from "./TalentsRepository";
import { toRelationalCreateQuery, toRelationalUpdateQuery } from "../utils";

export function programToPrismaInput(program: Program) {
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
    });
}

export function programsFindManyOptionAdapter(option: ProgramsFindManyOptions) {
    return {
        take: option.take,
        skip: option.skip,
        cursor: option.cursor ? { id: option.cursor } : undefined,
        where: {
            status: Array.isArray(option.status) ? { in: option.status } : option.status,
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
                talents: type === "relation",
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
                talents: type === "relation",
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
                talents: type === "relation",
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
                talents: type === "relation",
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
                    talents: type === "relation",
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
            let talentsQuery = undefined;
            if (isRelational) {
                const talents = await this.prisma.talent.findMany({
                    where: {
                        programs: {
                            some: {
                                id: savedProgram.id,
                            },
                        },
                    },
                });
                talentsQuery = toRelationalUpdateQuery(talents, program.talents, talentToPrismaInput);
            }

            const newData = await this.prisma.program.update({
                where: { id: savedProgram.id },
                data: {
                    ...programToPrismaInput(program),
                    talents: talentsQuery,
                },
                include: {
                    talents: isRelational,
                },
            });

            return this.prismaToEntity<Type>(newData);
        } else {
            const unsavedProgram = program as Program<"unsaved", Type>;
            const newData = await this.prisma.program.create({
                data: {
                    ...programToPrismaInput(program),
                    talents: unsavedProgram.talents
                        ? toRelationalCreateQuery(unsavedProgram.talents, talentToPrismaInput)
                        : undefined,
                },
                include: {
                    talents: isRelational,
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

    private prismaToEntity<Type extends EntityType = "normal">(
        data: PrismaProgram | (PrismaProgram & { talents: PrismaTalent[] })
    ): Program<"saved", Type> {
        const program = prismaOutputToProgram(data);

        if ("talents" in data) {
            return program.update({
                talents: data.talents.map((talent) => prismaOutputToTalent(talent)),
            });
        }

        return program;
    }
}
