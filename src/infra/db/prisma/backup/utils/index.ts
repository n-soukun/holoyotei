type TransFormerOutputType = number | string | Array<number | string> | undefined;
type Transformers<T, V extends TransFormerOutputType> = [(v: T) => V, (v: V) => T];

export type Converters = {
    number: Transformers<number, number>;
    string: Transformers<string, string>;
    date: Transformers<Date, number>;
    boolean: Transformers<boolean, number>;
};

const converters: Converters = {
    number: [(value: number) => value, (value: number) => value],
    string: [(value: string) => value, (value: string) => value],
    date: [(value: Date) => value.getTime(), (value: number) => new Date(value)],
    boolean: [(value: boolean) => (value ? 1 : 0), (value: number) => value === 1],
} as const;

export function t<T extends keyof Converters>(t: T): Converters[T] {
    return converters[t];
}

export type TypeFn<T extends keyof Converters> = typeof t<T>;

export function arr<T, V extends number | string>(t: Transformers<T, V>): Transformers<Array<T>, Array<V>> {
    return [
        (value: Array<T>) => value.map(t[0]),
        (value: Array<V>) => {
            if (Array.isArray(value) == false) {
                throw new Error("value is not array: " + value);
            }
            return value.map((v) => t[1](v));
        },
    ];
}

export function optional<T, V extends TransFormerOutputType>(
    t: Transformers<T, V>
): Transformers<T | null, V | undefined> {
    return [
        (value: T | null) => (value === null ? undefined : t[0](value)),
        (value: V | undefined) => (value === undefined ? null : t[1](value)),
    ];
}

export type TypeInfer<T extends Record<string, any>> = {
    [K in keyof T]: T[K] extends readonly [(v: any) => any, (v: any) => infer D]
        ? D
        : T[K] extends [(v: any[]) => any, (v: any) => infer A]
        ? A
        : any;
};

function numToAlphabet(num: number): string {
    let result = "";
    let n = num;
    while (n > 0) {
        n--;
        const remainder = n % 26;
        result = String.fromCharCode(remainder + 97) + result; // 97 is the ASCII code for 'a'
        n = Math.floor(n / 26);
    }
    return result;
}

function alphabetToNum(str: string): number {
    let result = 0;
    for (let i = 0; i < str.length; i++) {
        result *= 26;
        result += str.charCodeAt(i) - 97 + 1; // 'a' is 97 in ASCII
    }
    return result;
}

export function toCompressedObject<T extends Record<string, Transformers<any, any>>>(
    scheme: T,
    obj: Record<string, any>
) {
    let compressed: Record<string, any> = {};

    for (const [k, v] of Object.entries(obj)) {
        const index = Object.keys(scheme).indexOf(k);
        const key = numToAlphabet(index + 1);
        compressed[key] = scheme[k][0](v);
    }

    return compressed;
}

export function parseCompressedObject<T extends Record<string, Transformers<any, any>>>(
    scheme: T,
    obj: Record<string, any>
): TypeInfer<T> {
    const output: Record<string, any> = {};
    for (const [k, v] of Object.entries(obj)) {
        const keyIndex = alphabetToNum(k);
        const schemeKey = Object.keys(scheme)[keyIndex - 1];
        if (scheme[schemeKey]) {
            output[schemeKey] = scheme[schemeKey][1](v);
        }
    }

    return output as TypeInfer<T>;
}
