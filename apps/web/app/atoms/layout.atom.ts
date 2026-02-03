import { atomWithStorage, createJSONStorage } from "jotai/utils";

export const sidebarTypeAtom = atomWithStorage<"short" | "full">(
    "__holoyotei__sidebarType",
    "full",
    createJSONStorage(() => sessionStorage)
);

export const theaterModeAtom = atomWithStorage<boolean>(
    "__holoyotei__theaterMode",
    false,
    createJSONStorage(() => sessionStorage)
);

export const activeTabAtom = atomWithStorage<string>(
    "__holoyotei__showChat",
    "recommended",
    createJSONStorage(() => sessionStorage)
);
