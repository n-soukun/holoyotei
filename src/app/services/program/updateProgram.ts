import type { UpdateProgramDTO } from "@/core/dtos/program/UpdateProgramDTO";
import { type Program } from "@/core/entities/Program";
import type { IProgramsRepository } from "../../repositories/IProgramsRepository";
import { programChangeEventHandler } from "../events/programChange";
import { ISendNoticeProvider } from "@/app/providers/SendNotice";

export async function updateProgram(
    id: number,
    data: Partial<UpdateProgramDTO>,
    repo: IProgramsRepository,
    sendNoticeProvider: ISendNoticeProvider
): Promise<Program<"saved">> {
    const program = await repo.findById(id);
    if (!program) {
        throw new Error("Program not found");
    }

    const updated = program.update(data);
    const saved = await repo.save(updated);

    programChangeEventHandler(program, saved, sendNoticeProvider);

    return saved;
}
