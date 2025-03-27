import fs from "fs";
import path from "path";

import { PackerMetaData } from "../base/packer";
import { BProgramV1Scheme } from "./schema/program";
import { BTalentV1Scheme } from "./schema/talent";
import { BTalentGroupV1Scheme } from "./schema/talentGroup";
import { BYtChannelV1Scheme } from "./schema/ytChannel";
import { toCompressedObject, TypeInfer } from "../utils";

const metadata = {
    version: "1",
    schemes: ["talent", "talentGroup", "ytChannel", "program"],
    max_items: 100,
};

const schemes = {
    program: BProgramV1Scheme,
    talent: BTalentV1Scheme,
    talentGroup: BTalentGroupV1Scheme,
    ytChannel: BYtChannelV1Scheme,
} as const;

type SchemeName = keyof typeof schemes;

export type SchemeType<T extends SchemeName> = TypeInfer<(typeof schemes)[T]>;

interface DataBox<T extends SchemeName> {
    version: string;
    scheme: T;
    data: any[];
}

interface DataPackerV1Option {
    outputPath: string;
}

export class DataPackerV1 implements PackerMetaData {
    readonly version: string = "1";
    readonly outputPath: string;
    private indexs: { [key in SchemeName]: number } = {
        program: 0,
        talent: 0,
        talentGroup: 0,
        ytChannel: 0,
    };
    constructor(option: DataPackerV1Option) {
        const path = this.createDirectory(option.outputPath);
        this.outputPath = path;
    }

    push<T extends SchemeName>(scheme: T, items: SchemeType<T>[]): void {
        if (items.length > 100) {
            throw new Error("Too many items. Items must be less than 100.");
        }
        const data = items.map((item) => toCompressedObject(schemes[scheme], item));
        const box: DataBox<T> = {
            version: this.version,
            scheme,
            data,
        };
        this.writeBox(box);
    }

    private createDirectory(basePath: string): string {
        try {
            const date = new Date();
            const dirName = date.toISOString().replace(/:/g, "-");
            const outputPath = path.join(basePath, dirName);
            fs.mkdirSync(outputPath, { recursive: true });
            // メタデータの書き込み
            const metaPath = path.join(outputPath, "head.json");
            fs.writeFileSync(metaPath, JSON.stringify(metadata));
            return outputPath;
        } catch (error) {
            throw new Error("ディレクトリの作成に失敗しました", {
                cause: error,
            });
        }
    }

    private async writeBox<T extends SchemeName>(box: DataBox<T>) {
        try {
            const fileName = `${box.scheme}_${this.indexs[box.scheme]}.json`;
            const filePath = path.join(this.outputPath, fileName);
            fs.writeFileSync(filePath, JSON.stringify(box));
            this.indexs[box.scheme]++;
        } catch (error) {
            throw new Error("データボックスの書き込みに失敗しました", {
                cause: error,
            });
        }
    }
}
