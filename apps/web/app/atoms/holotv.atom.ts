import { atom } from "jotai";
import type { Program, Talent } from "@holoyotei/db";

type ProgramPickKeys = "id" | "videoId" | "title" | "status" | "url" | "scheduledStartTime" | "topicId";
type TalentPickKeys = "id" | "nameJp" | "nameEn" | "icon" | "youtubeChannelUrl";

export type ProgramWithTalent = Pick<Program, ProgramPickKeys> & {
    talent?: Pick<Talent, TalentPickKeys> | null;
};

export interface HoloTvState {
    program: ProgramWithTalent | null;
    isFavorite: boolean;
    isPlaying: boolean;
    omit: number[];
}

export const holoTvAtom = atom<HoloTvState>({
    program: null,
    isFavorite: false,
    isPlaying: false,
    omit: [],
});

export const holoTvPlayingAtom = atom(
    (get) => get(holoTvAtom).isPlaying,
    (get, set, playing: boolean) => {
        set(holoTvAtom, (prev) => ({ ...prev, isPlaying: playing }));
    }
);

export const holoTvProgramAtom = atom(
    (get) => get(holoTvAtom).program,
    (get, set, program: ProgramWithTalent | null) => {
        set(holoTvAtom, (prev) => ({ ...prev, program }));
    }
);
