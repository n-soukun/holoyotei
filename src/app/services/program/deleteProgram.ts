import type { IProgramsRepository } from "../../repositories/IProgramsRepository";

export async function deleteProgram(
  id: number,
  repo: IProgramsRepository
): Promise<void> {
  const program = await repo.findById(id);
  if (!program) {
    throw new Error("Program not found");
  }

  return repo.delete(id);
}
