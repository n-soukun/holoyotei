import { Program } from "@/core/entities/Program";
import type { CreateEntityDTO, EntityState, EntityType } from "../../base/Entity";
import { YouTubeChannel } from "../../entities/YouTubeChannel";
import { TalentGroup } from "@/core/entities/TalentGroup";

export type CreateNoramlTalentDTO = {
    nameJp: string;
    nameEn: string;
    icon: string;
    birthday: Date;
    debut: Date;
    youtubeSubscribers: number;
    isGraduated: boolean;
    isGroup: boolean;
};

export type CreateRelationTalentDTO = {
    ytChannels: YouTubeChannel[];
    programs: Program[];
    colaboPrograms: Program[];
    talentGroups: TalentGroup[];
};

export type CreateTalentDTO<
    Saved extends EntityState = EntityState,
    Type extends EntityType = EntityType
> = Type extends "normal"
    ? CreateEntityDTO<Saved> & CreateNoramlTalentDTO
    : Type extends "relation"
    ? CreateEntityDTO<Saved> & CreateNoramlTalentDTO & CreateRelationTalentDTO
    : never;

export type AnyCreateTalentDTO =
    | CreateTalentDTO<"saved", "normal">
    | CreateTalentDTO<"unsaved", "normal">
    | CreateTalentDTO<"saved", "relation">
    | CreateTalentDTO<"unsaved", "relation">;
