import { Prettify } from "../../utils";
import { TypeInfer } from "../utils";
import { BProgramV1Scheme } from "./schema/program";
import { BTalentV1Scheme } from "./schema/talent";
import { BTalentGroupV1Scheme } from "./schema/talentGroup";
import { BYtChannelV1Scheme } from "./schema/ytChannel";

export const schemes = {
    program: BProgramV1Scheme,
    talent: BTalentV1Scheme,
    talentGroup: BTalentGroupV1Scheme,
    ytChannel: BYtChannelV1Scheme,
} as const;

export type SchemeName = keyof typeof schemes;

export type SchemeType<T extends SchemeName> = Prettify<TypeInfer<(typeof schemes)[T]>>;

export interface DataBox<T extends SchemeName> {
    version: string;
    scheme: T;
    data: any[];
}

export interface MetaData {
    version: string;
    schemes: SchemeName[];
    max_items: number;
}
