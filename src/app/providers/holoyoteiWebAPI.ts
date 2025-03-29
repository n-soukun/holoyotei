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
    banner: string | null;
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

export interface IHoloyoteiWebAPIProvider {
    talents: IHoloyoteiWebAPITalentsResource;
    programs: IHoloyoteiWebAPIProgramsResource;
}

export interface IHoloyoteiWebAPITalentsResource {
    list: () => Promise<TalentListResponse>;
    get: (id: number) => Promise<D1Talent | null>;
    create: (talent: D1Talent) => Promise<void>;
    update: (id: number, talent: D1Talent) => Promise<void>;
    delete: (id: number) => Promise<void>;
}

export interface IHoloyoteiWebAPIProgramsResource {
    colaboTalents: IHoloyoteiWebAPIColaboTalentsResource;
    list: () => Promise<ProgramListResponse>;
    get: (id: number) => Promise<D1Program | null>;
    create: (program: CreateD1ProgramDTO) => Promise<void>;
    update: (id: number, program: UpdateD1ProgramDTO) => Promise<void>;
    delete: (id: number) => Promise<void>;
}

export interface IHoloyoteiWebAPIColaboTalentsResource {
    list: (programId: number) => Promise<ColaboTalentListResponse>;
    set: (programId: number, talentIdList: number[]) => Promise<void>;
}
