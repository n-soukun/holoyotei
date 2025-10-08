import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

export type MyOshiId = { id: number; index: number }[];

export const myOshiAtom = atomWithStorage<MyOshiId>("myOshi", []);

export interface MyOshiState {
  id: number;
  status: string;
  url: string;
}

export const myOshiStateAtom = atom<MyOshiState[]>([]);
