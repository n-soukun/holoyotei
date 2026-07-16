/**
 * YouTube の説明文をラップする Value Object
 * @example
 * const vo = new YouTubeDescription(description);
 * vo.extractAtUsernames();
 */
export class YouTubeDescription {
    private readonly description: string;

    constructor(description: string) {
        this.description = description ?? "";
    }

    /**
     * `@username` 形式のユーザー名を配列で返す
     */
    extractAtUsernames(): string[] {
        const colaboTalentsHandle = this.description.match(/@\w+/g) ?? [];
        const customUrls = colaboTalentsHandle.map((s) => s.trim().toLocaleLowerCase());
        return customUrls;
    }

    /** 元の説明文を返す */
    toString(): string {
        return this.description;
    }
}

export default YouTubeDescription;
