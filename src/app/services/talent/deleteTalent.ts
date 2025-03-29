import type { ITalentsRepository } from "../../repositories/ITalentsRepository";

export async function deleteTalent(id: number, repo: ITalentsRepository): Promise<void> {
    const talent = await repo.findById(id);
    if (!talent) {
        throw new Error("Talent not found");
    }

    return repo.delete(id);
}
