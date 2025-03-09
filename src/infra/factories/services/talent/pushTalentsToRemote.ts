import { Talent } from "@/core/entities/Talent";
import { pushTalentsToRemote } from "@/app/services/talent/pushTalentsToRemote";
import { createHoloyoteiWebAPIProvider } from "../../providers/axios/HoloyoteiWebAPI";

export async function pushTalentsToRemoteService(talents: Talent<"saved", "relation">[]) {
    const api = createHoloyoteiWebAPIProvider();
    return pushTalentsToRemote(talents, api);
}
