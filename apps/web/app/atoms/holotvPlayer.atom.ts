import { atomWithStorage, createJSONStorage } from "jotai/utils";

const localJSONStorage = <T>() =>
    typeof window === "undefined" ? undefined : createJSONStorage<T>(() => window.localStorage);

export const holotvPlayerVolumeAtom = atomWithStorage<number>(
    "__holoyotei__holotvPlayerVolume",
    50,
    localJSONStorage<number>(),
    { getOnInit: true }
);
