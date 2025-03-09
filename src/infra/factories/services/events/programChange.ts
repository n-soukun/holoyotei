import { ProgramChangeEventHandler } from "@/app/services/events/programChange";
import { createSendNoticeProvider } from "../../providers/bullmq/SendNotice";
import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";
import { TalentsRepository } from "@/infra/db/prisma/repositories/TalentsRepository";
import { createHoloyoteiWebAPIProvider } from "../../providers/axios/HoloyoteiWebAPI";

export function createProgramChangeEventHandler() {
    const prisma = createPrismaClient();
    const programsRepo = new ProgramsRepository(prisma);
    const talentsRepo = new TalentsRepository(prisma);
    const notice = createSendNoticeProvider();
    const api = createHoloyoteiWebAPIProvider();
    return new ProgramChangeEventHandler(programsRepo, talentsRepo, notice, api);
}
