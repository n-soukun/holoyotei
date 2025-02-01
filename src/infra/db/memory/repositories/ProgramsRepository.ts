import type { Program } from "@/core/entities/Program";
import type { IProgramsRepository } from "@/app/repositories/IProgramsRepository";

export class ProgramsRepository implements IProgramsRepository {
    private id = 0;
    private programs: Program<"saved">[] = [];

    async findById(id: number): Promise<Program<"saved"> | null> {
        const program = this.programs.find((p) => p.id === id);
        return program ?? null;
    }

    async findByVideoId(videoId: string): Promise<Program<"saved"> | null> {
        const program = this.programs.find((p) => p.videoId === videoId);
        return program ?? null;
    }

    async findMany(): Promise<Program<"saved">[]> {
        return this.programs;
    }

    async save(program: Program<"saved"> | Program<"unsaved">): Promise<Program<"saved">> {
        const date = new Date();

        let saved;
        if (program.isSaved()) {
            saved = program.save({
                updatedAt: date,
            });
            this.programs[program.id] = saved;
        } else {
            saved = program.save({
                id: this.id,
                createdAt: date,
                updatedAt: date,
            });
            this.programs.push(saved);
            this.id++;
        }
        return saved;
    }

    async delete(id: number): Promise<void> {
        this.programs = this.programs.filter((p) => p.id !== id);
    }
}
