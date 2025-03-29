import { IHoloProWebProvider, TalentInfoContentData, TalentsContentData } from "@/app/providers/HoloProWeb";

import runTalents from "@/infra/cheerio/hololive.hololivepro.com/talents";
import runTalentInfo from "@/infra/cheerio/hololive.hololivepro.com/talents/talentPage";

export class HoloProWebProvider implements IHoloProWebProvider {
    constructor() {}

    fetchTalents(gp?: string): Promise<TalentsContentData> {
        return runTalents(gp);
    }

    fetchTalentInfo(url: string): Promise<TalentInfoContentData> {
        return runTalentInfo(url);
    }
}
