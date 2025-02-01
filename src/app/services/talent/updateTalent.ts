import type { UpdateTalentDTO } from "@/core/dtos/talent/UpdateTalentDTO";
import { type Talent } from "@/core/entities/Talent";
import type { ITalentsRepository } from "../../repositories/ITalentsRepository";

export async function updateTalent(
    id: number,
    data: Partial<UpdateTalentDTO>,
    repo: ITalentsRepository
): Promise<Talent<"saved">> {
    const talent = await repo.findById(id);
    if (!talent) {
        throw new Error("Talent not found");
    }

    const updated = talent.update(data);
    const saved = await repo.save(updated);
    return saved;
}
