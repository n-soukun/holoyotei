import { Prisma, PrismaClient, Talent as PrismaTalent, YouTubeChannel as PrismaYTChannel } from "../generated/client";
import { EntityType } from "@/core/base/Entity";
import { YouTubeChannel } from "@/core/entities/YouTubeChannel";
import { IYTChannelsRepository, YTChannelsFindManyOptions } from "@/app/repositories/IYTChannelsRepository";
import { prismaOutputToTalent, talentToPrismaInput } from "./TalentsRepository";
import { toOneRelationalRequireQuery, toOneRelationalOptionalQuery } from "../utils";

export function ytChannelToPrismaInput(ytChannel: YouTubeChannel): Prisma.YouTubeChannelCreateInput {
    return {
        channelId: ytChannel.channelId,
        customUrl: ytChannel.customUrl,
        title: ytChannel.title,
        icon: ytChannel.icon,
        bannerExternalUrl: ytChannel.bannerExternalUrl,
        url: ytChannel.url,
        subscriberCount: ytChannel.subscriberCount,
        callbackUrl: ytChannel.callbackUrl,
    };
}

export function prismaOutputToYTChannel(data: PrismaYTChannel): YouTubeChannel<"saved", EntityType> {
    return new YouTubeChannel({
        id: data.id,
        createdAt: data.createdAt,
        updatedAt: data.updatedAt,
        channelId: data.channelId,
        customUrl: data.customUrl,
        talentId: data.talentId,
        title: data.title,
        icon: data.icon,
        bannerExternalUrl: data.bannerExternalUrl,
        url: data.url,
        subscriberCount: data.subscriberCount,
        callbackUrl: data.callbackUrl,
    });
}

export function ytChannelsFindManyOptionAdapter(option: YTChannelsFindManyOptions) {
    return {
        take: option.take,
        skip: option.skip,
        cursor: option.cursor ? { id: option.cursor } : undefined,
        where: {
            id: {
                equals: !Array.isArray(option.id) ? option.id : undefined,
                in: Array.isArray(option.id) ? option.id : undefined,
            },
            customUrl: {
                equals: !Array.isArray(option.customUrl) ? option.customUrl : undefined,
                in: Array.isArray(option.customUrl) ? option.customUrl : undefined,
            },
        },
    };
}

export class YTChannelsRepository implements IYTChannelsRepository {
    private prisma: PrismaClient;

    constructor(prisma: PrismaClient) {
        this.prisma = prisma;
    }

    async findById<Type extends EntityType = "normal">(
        id: number,
        type?: Type
    ): Promise<YouTubeChannel<"saved", Type> | null> {
        const data = await this.prisma.youTubeChannel.findUnique({
            where: { id },
            include: {
                talent: type === "relation",
            },
        });
        if (!data) return null;

        return this.prismaToEntity<Type>(data);
    }

    async findByChannelId<Type extends EntityType = "normal">(
        channelId: string,
        type?: Type
    ): Promise<YouTubeChannel<"saved", Type> | null> {
        const data = await this.prisma.youTubeChannel.findUnique({
            where: { channelId },
            include: {
                talent: type === "relation",
            },
        });
        if (!data) return null;

        return this.prismaToEntity<Type>(data);
    }

    async findMany<Type extends EntityType = "normal">(
        option: YTChannelsFindManyOptions,
        type?: Type
    ): Promise<YouTubeChannel<"saved", Type>[]> {
        const data = await this.prisma.youTubeChannel.findMany({
            ...ytChannelsFindManyOptionAdapter(option),
            include: {
                talent: type === "relation",
            },
        });

        return data.map((ytChannel) => this.prismaToEntity<Type>(ytChannel));
    }

    async save<Type extends EntityType = "normal">(
        ytChannel: YouTubeChannel<any, Type>
    ): Promise<YouTubeChannel<"saved", Type>> {
        if (ytChannel.id !== null) {
            const talentQuery = toOneRelationalOptionalQuery(ytChannel.talent, talentToPrismaInput);
            const newYTChannel = await this.prisma.youTubeChannel.update({
                where: { id: (ytChannel as YouTubeChannel<"saved", Type>).id },
                data: {
                    ...ytChannelToPrismaInput(ytChannel),
                    talent: ytChannel.talent ? talentQuery : undefined,
                },
                include: {
                    talent: ytChannel.isRelational(),
                },
            });

            return this.prismaToEntity<Type>(newYTChannel);
        } else {
            const talentQuery = toOneRelationalRequireQuery(ytChannel.talent, talentToPrismaInput);
            const newYTChannel = await this.prisma.youTubeChannel.create({
                data: {
                    ...ytChannelToPrismaInput(ytChannel),
                    talent: ytChannel.talent ? talentQuery : undefined,
                },
                include: {
                    talent: ytChannel.isRelational(),
                },
            });

            return this.prismaToEntity<Type>(newYTChannel);
        }
    }

    async delete(id: number): Promise<void> {
        await this.prisma.youTubeChannel.delete({
            where: { id },
        });
    }

    private prismaToEntity<Type extends EntityType = "normal">(
        data: PrismaYTChannel | (PrismaYTChannel & { talent: PrismaTalent })
    ): YouTubeChannel<"saved", Type> {
        const ytChannel = prismaOutputToYTChannel(data);

        if ("talent" in data) {
            return ytChannel.update({
                talent: prismaOutputToTalent(data.talent),
            });
        }

        return ytChannel;
    }
}
