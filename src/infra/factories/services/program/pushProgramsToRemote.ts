import { Program } from "@/core/entities/Program";
import { pushProgramsToRemote } from "@/app/services/program/pushProgramsToRemote";
import { createHoloyoteiWebAPIProvider } from "../../providers/axios/HoloyoteiWebAPI";

export function pushProgramsToRemoteService(programs: Program<"saved", "relation">[]): Promise<void> {
    const api = createHoloyoteiWebAPIProvider();
    return pushProgramsToRemote(programs, api);
}
