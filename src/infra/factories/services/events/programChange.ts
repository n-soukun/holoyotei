import { ProgramChangeEventHandler } from "@/app/services/events/programChange";
import { HoloyoteiWebAPIProvider } from "@/infra/axios/providers/holoyoteiWeb";
import { createSendNoticeProvider } from "../../providers/bullmq/SendNotice";
import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";
import { TalentsRepository } from "@/infra/db/prisma/repositories/TalentsRepository";

export function createProgramChangeEventHandler() {
    const prisma = createPrismaClient();
    const programsRepo = new ProgramsRepository(prisma);
    const talentsRepo = new TalentsRepository(prisma);
    const notice = createSendNoticeProvider();
    const api = new HoloyoteiWebAPIProvider();
    return new ProgramChangeEventHandler(programsRepo, talentsRepo, notice, api);
}
