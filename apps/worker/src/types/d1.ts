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
export type CreateD1ProgramDTO = Omit<D1Program, "createdAt" | "updatedAt">;
export type UpdateD1ProgramDTO = Partial<CreateD1ProgramDTO>;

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
export type CreateD1TalentDTO = Omit<D1Talent, "createdAt" | "updatedAt">;
export type UpdateD1TalentDTO = Partial<CreateD1TalentDTO>;

export interface ColaboTalentListResponse {
    talents: D1Talent[];
    size: number;
}
