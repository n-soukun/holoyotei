export function nullToUndefined<T>(value: T | null): T | undefined {
    return value ?? undefined;
}

type TransFormerType = "required" | "optional";
type Transformers<T, V extends TransFormerType = TransFormerType> = V extends "optional"
    ? [(v: T | null) => string | undefined, (v: string | undefined) => T | null]
    : [(v: T) => string, (v: string) => T];

export type Converters = {
    number: Transformers<number, "required">;
    string: Transformers<string, "required">;
    date: Transformers<Date, "required">;
    boolean: Transformers<boolean, "required">;
};

const converters: Converters = {
    number: [(value: number) => value.toString(), (value: string) => parseInt(value)],
    string: [(value: string) => value, (value: string) => value],
    date: [(value: Date) => value.toISOString(), (value: string) => new Date(value)],
    boolean: [(value: boolean) => (value ? "1" : "0"), (value: string) => value === "1"],
} as const;

export function t<T extends keyof Converters>(t: T): Converters[T] {
    return converters[t];
}

export type TypeFn<T extends keyof Converters> = typeof t<T>;

function encodeArrayItem(v: string): string {
    return v.replace(/\\/g, "\\\\").replace(/,/g, "\\,");
}

function decodeArrayItem(v: string): string {
    return v.replace(/\\,/g, ",").replace(/\\\\/g, "\\");
}

export function arr<T>(t: Transformers<T, "required">): Transformers<Array<T>, "required"> {
    return [
        (value: Array<T>) => value.map(t[0]).map(encodeArrayItem).join(","),
        (value: string) =>
            value
                .split(",")
                .map(decodeArrayItem)
                .map((v) => t[1](v)),
    ];
}

export function optional<T>(t: Transformers<T, "required">): Transformers<T, "optional"> {
    return [
        (value: T | null) => (value === null ? undefined : t[0](value)),
        (value?: string) => (value === undefined ? null : t[1](value)),
    ];
}

export type TypeInfer<T extends Record<string, any>> = {
    [K in keyof T]: T[K] extends readonly [(v: any) => any, (v: any) => infer D]
        ? D
        : T[K] extends [(v: any[]) => any, (v: any) => infer A]
        ? A
        : any;
};

export function toCompressedObject<T extends Record<string, Transformers<any>>>(scheme: T, obj: Record<string, any>) {
    let compressed: Record<string, any> = {};
    // キーをa,b,c...にして圧縮
    // zまで行ったらaa,ab,ac...となる
    let key = "a";
    function nextKey(key: string): string {
        const list = key.split("");
        const lastIndex = list.length - 1;
        if (list[lastIndex] === "z") {
            if (list.length === 1) {
                return "aa";
            } else {
                return nextKey(key.slice(0, -1)) + "a";
            }
        } else {
            list[lastIndex] = String.fromCharCode(list[lastIndex].charCodeAt(0) + 1);
            return list.join("");
        }
    }

    for (const [k, v] of Object.entries(obj)) {
        compressed[key] = scheme[k][0](v);
        key = nextKey(key);
    }

    return compressed;
}

export function fromCompressedJson<T extends Record<string, Transformers<any>>>(scheme: T, json: string): TypeInfer<T> {
    const compressed = JSON.parse(json);

    const obj: Record<string, any> = {};
    for (const [k, v] of Object.entries(scheme)) {
        obj[k] = v[1](compressed[k]);
    }

    return obj as TypeInfer<T>;
}
