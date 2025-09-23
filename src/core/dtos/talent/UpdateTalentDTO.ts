import { Program } from "@/core/entities/Program";
import { YouTubeChannel } from "../../entities/YouTubeChannel";
import { TalentGroup } from "@/core/entities/TalentGroup";

export type UpdateTalentDTO = {
    nameJp: string;
    nameEn: string;
    icon: string;
    birthday: Date;
    debut: Date;
    youtubeSubscribers: number;
    activeScore: number | null;
    isGraduated: boolean;
    isGroup: boolean;
    ytChannels: YouTubeChannel[] | null;
    programs: Program[] | null;
    colaboPrograms: Program[] | null;
    talentGroups: TalentGroup[] | null;
};
