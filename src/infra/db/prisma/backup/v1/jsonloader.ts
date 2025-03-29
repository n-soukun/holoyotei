import fs from "fs";
import { DataBox, MetaData, SchemeName, schemes, SchemeType } from ".";
import { parseCompressedObject } from "../utils";

export interface JsonLoaderV1Options {
    inputPath: string;
}

export class JsonLoaderV1 {
    readonly version: string = "1";
    readonly inputPath: string;
    readonly pipeCallbacks = new Map<SchemeName, (item: any[]) => void | Promise<void>>();
    constructor(option: JsonLoaderV1Options) {
        this.inputPath = option.inputPath;
    }

    onLoad<T extends SchemeName>(scheme: T, callback: (item: SchemeType<T>[]) => void | Promise<void>): void {
        this.pipeCallbacks.set(scheme, callback as any);
    }

    async start(): Promise<void> {
        const head = fs.readFileSync(`${this.inputPath}/head.json`, "utf-8");
        const metadata = JSON.parse(head) as MetaData;
        if (metadata.version !== this.version) {
            throw new Error(`Version mismatch: expected ${this.version}, got ${metadata.version}`);
        }

        const fileList = fs.readdirSync(this.inputPath);

        // 未知のスキーマ名を持つファイルを除外
        const schemeNames = Object.keys(schemes) as SchemeName[];
        const boxList = fileList.filter((file) => {
            const fileName = file.split("_")[0] as SchemeName;
            return schemeNames.includes(fileName) && file.endsWith(".json");
        });

        if (boxList.length === 0) {
            throw new Error("No JSON files found in the directory.");
        }

        // 優先順序でファイルをソート
        const priority = metadata.schemes;
        boxList.sort((a, b) => {
            const aIndex = priority.indexOf(a.split("_")[0] as SchemeName);
            const bIndex = priority.indexOf(b.split("_")[0] as SchemeName);
            return aIndex - bIndex;
        });

        for (const file of boxList) {
            const filePath = `${this.inputPath}/${file}`;
            const stat = fs.statSync(filePath);
            if (stat.isFile() && file.endsWith(".json")) {
                await this.readFile(filePath);
            }
        }
    }

    private async readFile(filePath: string): Promise<void> {
        console.log(`Reading file: ${filePath}`);
        const fileContent = fs.readFileSync(filePath, "utf-8");
        const box = this.validateJson(fileContent);
        if (!box) {
            console.warn(`Invalid JSON format in file: ${filePath}`);
            return;
        }
        const parsedData = box.data.map((d) => parseCompressedObject(schemes[box.scheme], d));

        const callback = this.pipeCallbacks.get(box.scheme);
        if (callback) {
            await callback(parsedData);
        } else {
            console.warn(`No callback found for scheme: ${box.scheme}`);
        }
    }

    private validateJson(json: string): DataBox<SchemeName> | false {
        const rawObject = JSON.parse(json) as DataBox<SchemeName>;

        if (rawObject.version !== this.version) {
            console.warn(`Version mismatch: expected ${this.version}, got ${rawObject.version}`);
            return false;
        }
        if (!rawObject.scheme) {
            console.warn("Scheme is not defined in the file.");
            return false;
        }
        if (!rawObject.data) {
            console.warn("Data is not defined in the file.");
            return false;
        }
        if (!Array.isArray(rawObject.data)) {
            console.warn("Data is not an array.");
            return false;
        }
        if (!schemes[rawObject.scheme]) {
            console.warn(`Unknown scheme: ${rawObject.scheme}`);
            return false;
        }

        return rawObject;
    }
}
