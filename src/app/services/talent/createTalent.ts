import type { CreateTalentDTO } from "@/core/dtos/talent/CreateTalentDTO";
import { Talent, type Talent } from "@/core/entities/Talent";
import type { ITalentsRepository } from "../../repositories/ITalentsRepository";

export async function createTalent(
    data: CreateTalentDTO<"unsaved">,
    repo: ITalentsRepository
): Promise<Talent<"saved">> {
    const talent = new Talent(data);
    const saved = await repo.save(talent);
    return saved;
}
