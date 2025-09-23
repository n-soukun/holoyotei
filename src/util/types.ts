export type PickEnableKeyof<T extends {}, Filter extends string> = {
    [K in keyof T]-?: K extends Filter ? (T[K] extends undefined ? never : K) : never;
}[keyof T];
