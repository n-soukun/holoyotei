import { ISendNoticeProvider } from "@/app/providers/SendNotice";
import type { IProgramsRepository } from "../../repositories/IProgramsRepository";
import { programChangeEventHandler } from "../events/programChange";

export async function deleteProgram(
    id: number,
    repo: IProgramsRepository,
    sendNoticeProvider: ISendNoticeProvider
): Promise<void> {
    const program = await repo.findById(id);
    if (!program) {
        throw new Error("Program not found");
    }

    await repo.delete(id);

    programChangeEventHandler(program, null, sendNoticeProvider);
}
