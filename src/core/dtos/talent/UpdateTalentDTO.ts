import { Program } from "@/core/entities/Program";
import { EntityType } from "../../base/Entity";
import { YouTubeChannel } from "../../entities/YouTubeChannel";
import { TalentGroup } from "@/core/entities/TalentGroup";

export type UpdateNormalTalentDTO = {
    nameJp: string;
    nameEn: string;
    icon: string;
    birthday: Date;
    debut: Date;
    youtubeSubscribers: number;
    isGraduated: boolean;
    isGroup: boolean;
};

export type UpdateRelationTalentDTO = {
    ytChannels: YouTubeChannel[];
    programs: Program[];
    colaboPrograms: Program[];
    talentGroups: TalentGroup[];
};

export type UpdateTalentDTO<Type extends EntityType = EntityType> = Type extends "normal"
    ? UpdateNormalTalentDTO
    : Type extends "relation"
    ? UpdateNormalTalentDTO & UpdateRelationTalentDTO
    : never;
