import type { Talent } from "@/core/entities/Talent";
import type { ITalentsRepository } from "../../repositories/ITalentsRepository";

export async function findTalentById(id: number, repo: ITalentsRepository): Promise<Talent<"saved"> | null> {
    const talent = await repo.findById(id);
    return talent;
}
