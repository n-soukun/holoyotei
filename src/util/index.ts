export async function wait(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

export function forEachChunk<T, V>(array: T[], chunkSize: number, callback: (chunk: T[]) => V): V[] {
    const result: V[] = [];
    for (let i = 0; i < array.length; i += chunkSize) {
        const chunk = array.slice(i, i + chunkSize);
        result.push(callback(chunk));
    }
    return result;
}
