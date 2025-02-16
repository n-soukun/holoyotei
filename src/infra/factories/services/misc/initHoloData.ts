import { HoloProWebProvider } from "@/infra/cheerio/providers/HoloProWeb";
import { createPrismaClient } from "@/infra/db/prisma";
import { TalentGroupsRepository } from "@/infra/db/prisma/repositories/TalentGroupsRepository";
import { TalentsRepository } from "@/infra/db/prisma/repositories/TalentsRepository";
import { YTChannelsRepository } from "@/infra/db/prisma/repositories/YTChannelsRepository";
import { createYouTubeDataAPIProvider } from "../../providers/youtube/YouTubeDataAPI";
import { AdditionalInputData, initHoloData, initHoloDataLoger } from "@/app/services/misc/initHoloData";

export function initHoloDataService(log?: initHoloDataLoger, data?: AdditionalInputData) {
    const holoProWebProvider = new HoloProWebProvider();
    const YouTubeDataAPIProvider = createYouTubeDataAPIProvider();
    const prisma = createPrismaClient();
    const talentsRepo = new TalentsRepository(prisma);
    const talentGroupsRepo = new TalentGroupsRepository(prisma);
    const ytChannelsRepo = new YTChannelsRepository(prisma);
    return initHoloData(
        holoProWebProvider,
        YouTubeDataAPIProvider,
        talentsRepo,
        talentGroupsRepo,
        ytChannelsRepo,
        log,
        data
    );
}
