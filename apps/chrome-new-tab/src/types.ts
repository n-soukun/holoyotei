export type BackgroundSettings = {
    type: "color" | "image";
    value: string;
    fileName?: string;
};

export type PinnedSite = {
    id: string;
    title: string;
    url: string;
};
