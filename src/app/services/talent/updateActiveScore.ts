import { ITalentsRepository } from "@/app/repositories/ITalentsRepository";

export async function updateActiveScore(id: number, repo: ITalentsRepository) {
    const talent = await repo.findById(id);
}
