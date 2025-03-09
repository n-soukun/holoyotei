import { Program } from "@/core/entities/Program";
import { Talent } from "@/core/entities/Talent";

export interface ProgramListResponse {
    programs: D1Program[];
    size: number;
}

export interface D1Program {
    id: number;
    title: string;
    thumbnail: string;
    scheduledTime: string;
    startTime: string | null;
    endTime: string | null;
    views: number;
    duration: number | null;
    url: string;
    talentId: number | null;
    createdAt: string;
    updatedAt: string;
}

export interface TalentListResponse {
    talents: D1Talent[];
    size: number;
}

export interface D1Talent {
    id: number;
    nameJp: string;
    nameEn: string;
    icon: string;
    status: number;
    youtubeSubscribers: number;
    url: string;
    isGroup: boolean;
    isGraduated: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface ColaboTalentListResponse {
    talents: D1Talent[];
    size: number;
}

export interface IPushToD1Provider {
    pushPrograms(programs: Program<"saved", "relation">[]): Promise<void>;
    pushTalents(talents: Talent<"saved", "relation">[]): Promise<void>;
}
