import { HoloyoteiWebAPIProvider } from "@/infra/axios/providers/holoyoteiWeb";
import { cacheStore } from "@/infra/db/keyv/cache";

export function createHoloyoteiWebAPIProvider() {
    return new HoloyoteiWebAPIProvider(cacheStore);
}
