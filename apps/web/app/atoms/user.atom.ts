import { atom } from "jotai";

export interface UserState {
    name: string;
    icon: string | null;
    email: string;
}

export const userAtom = atom<UserState | null>(null);
