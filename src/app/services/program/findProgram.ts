import type { Program } from "@/core/entities/Program";
import type { IProgramsRepository } from "../../repositories/IProgramsRepository";

export type findProgramUniqueOption = { id: number } | { videoId: string };

export interface findProgramOption {
    includeRelations?: boolean;
}

const defaultOption: findProgramOption = {
    includeRelations: false,
};

export async function findProgramById(
    uniqueKey: findProgramUniqueOption,
    option: findProgramOption = defaultOption,
    repo: IProgramsRepository
): Promise<Program<"saved"> | null> {
    if ("id" in uniqueKey) {
        return await repo.findById(uniqueKey.id, option.includeRelations ? "relation" : "normal");
    } else if ("videoId" in uniqueKey) {
        return await repo.findByVideoId(uniqueKey.videoId, option.includeRelations ? "relation" : "normal");
    } else {
        throw new Error("Invalid unique key");
    }
}
