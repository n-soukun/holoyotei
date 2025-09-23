import { pushTalentsToRemote, TalentWithRelations } from "@/app/services/talent/pushTalentsToRemote";
import { createHoloyoteiWebAPIProvider } from "../../providers/axios/HoloyoteiWebAPI";

export async function pushTalentsToRemoteService(talents: TalentWithRelations[]) {
    const api = createHoloyoteiWebAPIProvider();
    return pushTalentsToRemote(talents, api);
}
