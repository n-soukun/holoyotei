import type { IProgramsRepository } from "../../repositories/IProgramsRepository";
import { ProgramChangeEventHandler } from "../events/programChange";

export async function deleteProgram(
    id: number,
    repo: IProgramsRepository,
    eventHandler: ProgramChangeEventHandler
): Promise<void> {
    const program = await repo.findById(id);
    if (!program) {
        throw new Error("Program not found");
    }

    await repo.delete(id);

    eventHandler.handle(program, null);
}
