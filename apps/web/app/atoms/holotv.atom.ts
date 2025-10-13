import { atom } from "jotai";
import type { Program, Talent } from "@holoyotei/db";

export type ProgramWithTalent = Program & { talent?: Talent | null };

export interface HoloTvState {
    program: ProgramWithTalent | null;
    isPlaying: boolean;
}

export const holoTvAtom = atom<HoloTvState>({
    program: null,
    isPlaying: false,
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
