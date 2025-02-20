export interface IYouTubeVideoDescription {
    value: string;
    getCustomUrlList(): string[];
}

export class YouTubeVideoDescription implements IYouTubeVideoDescription {
    private description: string;

    constructor(description: string) {
        this.description = description;
    }

    public get value(): string {
        return this.description;
    }

    public getCustomUrlList(): string[] {
        // @から始まりスペースで区切られた文字列を取得
        const customUrlList = this.description.match(/@\w+/g);
        if (!customUrlList) {
            return [];
        } else {
            return customUrlList;
        }
    }
}
