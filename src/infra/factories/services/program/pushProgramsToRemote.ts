import { Program } from "@/core/entities/Program";
import { pushProgramsToRemote } from "@/app/services/program/pushProgramsToRemote";
import { createHoloyoteiWebAPIProvider } from "../../providers/axios/HoloyoteiWebAPI";
import { Talent } from "@/core/entities/Talent";

export function pushProgramsToRemoteService(
    programs: (Program<"saved"> & {
        colaboTalents: Talent<"saved">[];
    })[]
): Promise<void> {
    const api = createHoloyoteiWebAPIProvider();
    return pushProgramsToRemote(programs, api);
}
