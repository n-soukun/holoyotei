import { Program } from "@/core/entities/Program";
import type { CreateEntityDTO, EntityState } from "../../base/Entity";
import { YouTubeChannel } from "../../entities/YouTubeChannel";
import { TalentGroup } from "@/core/entities/TalentGroup";

export type CreateTalentDTO<Saved extends EntityState = EntityState> = CreateEntityDTO<Saved> & {
    nameJp: string;
    nameEn: string;
    icon: string;
    birthday: Date;
    debut: Date;
    youtubeSubscribers: number;
    activeScore: number | null;
    isGraduated: boolean;
    isGroup: boolean;
    ytChannels?: YouTubeChannel<EntityState>[] | null;
    programs?: Program<EntityState>[] | null;
    colaboPrograms?: Program<EntityState>[] | null;
    talentGroups?: TalentGroup<EntityState>[] | null;
};

export type AnyCreateTalentDTO = CreateTalentDTO<any>;
