import { atom } from "jotai";

export interface UserState {
  name: string;
  icon: string | null;
}

export const userAtom = atom<UserState | null>(null);
