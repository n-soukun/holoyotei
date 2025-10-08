import { atom } from "jotai";

export type topicState = string[];

export const topicAtom = atom<topicState>([]);
