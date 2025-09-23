import { Prisma, PrismaClient, Talent as PrismaTalent, YouTubeChannel as PrismaYTChannel } from "@prisma/client";
import { YouTubeChannel } from "@/core/entities/YouTubeChannel";
import {
    IYTChannelsRepository,
    YTChannelsFindByIdOptions,
    YTChannelsFindManyOptions,
} from "@/app/repositories/IYTChannelsRepository";
import { prismaOutputToTalent, talentsFindManyOptionAdapter, talentToPrismaInput } from "./TalentsRepository";
import { toOneRelationalRequireQuery, toOneRelationalOptionalQuery } from "../utils";

export type PrismaYTChannelWithRelations = PrismaYTChannel & { talent?: PrismaTalent | null };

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

export function prismaOutputToYTChannel(data: PrismaYTChannelWithRelations): YouTubeChannel<"saved"> {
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
        talent: data.talent ? prismaOutputToTalent(data.talent) : null,
    });
}

export function ytChannelsRelationOptionsAdapter(option: YTChannelsFindManyOptions) {
    return {
        talent: typeof option.talent === "object" ? { ...talentsFindManyOptionAdapter(option.talent) } : option.talent,
    };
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

    async findById(id: number, option?: YTChannelsFindByIdOptions): Promise<YouTubeChannel<"saved"> | null> {
        const data = await this.prisma.youTubeChannel.findUnique({
            where: { id },
            include: option ? ytChannelsRelationOptionsAdapter(option) : undefined,
        });
        if (!data) return null;

        return prismaOutputToYTChannel(data);
    }

    async findByChannelId(
        channelId: string,
        option?: YTChannelsFindByIdOptions
    ): Promise<YouTubeChannel<"saved"> | null> {
        const data = await this.prisma.youTubeChannel.findUnique({
            where: { channelId },
            include: option ? ytChannelsRelationOptionsAdapter(option) : undefined,
        });
        if (!data) return null;

        return prismaOutputToYTChannel(data);
    }

    async findMany(option: YTChannelsFindManyOptions): Promise<YouTubeChannel<"saved">[]> {
        const data = await this.prisma.youTubeChannel.findMany({
            ...ytChannelsFindManyOptionAdapter(option),
            include: option ? ytChannelsRelationOptionsAdapter(option) : undefined,
        });

        return data.map((ytChannel) => prismaOutputToYTChannel(ytChannel));
    }

    async save(ytChannel: YouTubeChannel<"unsaved"> | YouTubeChannel<"saved">): Promise<YouTubeChannel<"saved">> {
        if (ytChannel.isSaved()) {
            const talentQuery = toOneRelationalOptionalQuery(ytChannel.talent, talentToPrismaInput);
            const newYTChannel = await this.prisma.youTubeChannel.update({
                where: { id: ytChannel.id },
                data: {
                    ...ytChannelToPrismaInput(ytChannel),
                    talent: ytChannel.talent ? talentQuery : undefined,
                },
                include: {
                    talent: ytChannel.talent ? true : undefined,
                },
            });

            return prismaOutputToYTChannel(newYTChannel);
        } else {
            const talentQuery = toOneRelationalRequireQuery(ytChannel.talent, talentToPrismaInput);
            const newYTChannel = await this.prisma.youTubeChannel.create({
                data: {
                    ...ytChannelToPrismaInput(ytChannel),
                    talent: ytChannel.talent ? talentQuery : undefined,
                },
                include: {
                    talent: ytChannel.talent ? true : undefined,
                },
            });

            return prismaOutputToYTChannel(newYTChannel);
        }
    }

    async delete(id: number): Promise<void> {
        await this.prisma.youTubeChannel.delete({
            where: { id },
        });
    }
}
