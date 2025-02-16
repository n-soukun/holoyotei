import { IProgramsRepository } from "@/app/repositories/IProgramsRepository";
import { Program } from "@/core/entities/Program";
import { ProgramStatus } from "@/core/enums/program/ProgramStatus";

export interface findLiveandSoonProgramsOption {
    minLength: number;
    includeRelations: boolean;
}

const defaultOption: findLiveandSoonProgramsOption = {
    minLength: 50,
    includeRelations: false,
};

export async function findLiveAndSoonPrograms(
    option: Partial<findLiveandSoonProgramsOption> = defaultOption,
    repo: IProgramsRepository
): Promise<Program<"saved">[]> {
    const _option: findLiveandSoonProgramsOption = { ...defaultOption, ...option };
    const liveStreamings = await repo.findMany(
        {
            status: ProgramStatus.LIVE,
            orderBy: "scheduledStartTime",
            order: "asc",
        },
        _option.includeRelations ? "relation" : "normal"
    );

    if (liveStreamings.length >= _option.minLength) {
        return liveStreamings;
    } else {
        const scheduled = await repo.findMany(
            {
                take: _option.minLength - liveStreamings.length,
                status: ProgramStatus.SCHEDULED,
                orderBy: "scheduledStartTime",
                order: "asc",
            },
            _option.includeRelations ? "relation" : "normal"
        );
        return [...liveStreamings, ...scheduled];
    }
}
