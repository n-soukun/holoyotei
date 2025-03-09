export interface TalentData {
    url: string;
    name_jp: string;
    name_en: string;
    isGraduated: boolean;
}

export interface GroupData {
    name: string;
    url: string;
}

export interface TalentsContentData {
    talents: TalentData[];
    groups: GroupData[];
    currentGroup: string;
}

export interface TalentDetailData {
    birthday: string;
    debut: string;
    height: string;
    unitName: string;
    illustrator: string;
}

export interface TalentInfoContentData {
    name_jp: string;
    name_en: string;
    catchphrase: string;
    description: string;
    data: TalentDetailData;
    links: {
        name: string;
        url: string;
    }[];
    isGraduated: boolean;
}

export interface IHoloProWebProvider {
    fetchTalents: (gp?: string) => Promise<TalentsContentData>;
    fetchTalentInfo: (url: string) => Promise<TalentInfoContentData>;
}
