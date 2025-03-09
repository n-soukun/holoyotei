import { Program } from "@/core/entities/Program";
import { CreateProgramDTO } from "@/core/dtos/program/CreateProgramDTO";
import { createProgram } from "@/app/services/program/createProgram";
import { createPrismaClient } from "@/infra/db/prisma";
import { ProgramsRepository } from "@/infra/db/prisma/repositories/ProgramsRepository";
import { SendNoticeProvider } from "@/infra/bullmq/providers/SendNotice";
import { ProgramChangeEventHandler } from "@/app/services/events/programChange";
import { HoloyoteiWebAPIProvider } from "@/infra/axios/providers/holoyoteiWeb";
import { createProgramChangeEventHandler } from "../events/programChange";

export async function createProgramService(data: CreateProgramDTO<"unsaved">): Promise<Program<"saved">> {
    const prisma = createPrismaClient();
    const repo = new ProgramsRepository(prisma);
    const eventHandler = createProgramChangeEventHandler();
    return createProgram(data, repo, eventHandler);
}
