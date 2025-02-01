import type { ITalentsRepository } from "@/app/repositories/ITalentsRepository";
import type { Talent } from "@/core/entities/Talent";

export class TalentsRepository implements ITalentsRepository {
    private id = 0;
    private talents: Talent<"saved">[] = [];

    async findById(id: number): Promise<Talent<"saved"> | null> {
        const talent = this.talents.find((t) => t.id === id);
        return talent ?? null;
    }

    async findMany(): Promise<Talent<"saved">[]> {
        return this.talents;
    }

    async save(talent: Talent<"saved"> | Talent<"unsaved">): Promise<Talent<"saved">> {
        const date = new Date();

        let saved;
        if (talent.isSaved()) {
            saved = talent.save({
                updatedAt: date,
            });
            this.talents[talent.id] = saved;
        } else {
            this.id++;
            saved = talent.save({
                id: this.id,
                createdAt: date,
                updatedAt: date,
            });
            this.talents.push(saved);
        }
        return saved;
    }

    async delete(id: number): Promise<void> {
        this.talents = this.talents.filter((t) => t.id !== id);
    }
}
