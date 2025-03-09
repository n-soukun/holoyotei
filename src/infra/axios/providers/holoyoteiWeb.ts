import {
    ColaboTalentListResponse,
    CreateD1ProgramDTO,
    CreateD1TalentDTO,
    D1Program,
    D1Talent,
    IHoloyoteiWebAPIColaboTalentsResource,
    IHoloyoteiWebAPIProgramsResource,
    IHoloyoteiWebAPIProvider,
    IHoloyoteiWebAPITalentsResource,
    ProgramListResponse,
    TalentListResponse,
    UpdateD1ProgramDTO,
    UpdateD1TalentDTO,
} from "@/app/providers/holoyoteiWebAPI";
import { CacheStore } from "@/infra/db/keyv/cache";
import { holoyoteiWebClient } from "../holoyotei-web";

const DefaultCacheTTLMs = 1000 * 60 * 60;

export class HoloyoteiWebAPIProvider implements IHoloyoteiWebAPIProvider {
    talents: HoloyoteiWebAPITalentsResource;
    programs: HoloyoteiWebAPIProgramsResource;
    constructor(cacheStore: CacheStore) {
        this.talents = new HoloyoteiWebAPITalentsResource(cacheStore);
        this.programs = new HoloyoteiWebAPIProgramsResource(cacheStore);
    }
}

export class HoloyoteiWebAPITalentsResource implements IHoloyoteiWebAPITalentsResource {
    private cacheTTLMs = DefaultCacheTTLMs;
    constructor(private cacheStore: CacheStore) {}
    async list(): Promise<TalentListResponse> {
        const cacheData = await this.cacheStore.get<TalentListResponse>("d1-talents");
        if (cacheData) {
            return cacheData;
        }
        const response = await holoyoteiWebClient.get<TalentListResponse>("/talents");

        await this.cacheStore.set("d1-talents", response.data, this.cacheTTLMs);
        return response.data;
    }
    async get(id: number): Promise<D1Talent | null> {
        const cacheData = await this.cacheStore.get<D1Talent>("d1-talent-" + id);
        if (cacheData) {
            return cacheData;
        }

        const response = await holoyoteiWebClient.get<D1Talent>("/talents/" + id, {
            validateStatus: (status) => status === 200 || status === 404,
        });
        if (response.status === 404) {
            return null;
        }

        await this.cacheStore.set("d1-talent-" + id, response.data, this.cacheTTLMs);
        return response.data;
    }
    async create(talent: CreateD1TalentDTO): Promise<void> {
        const res = await holoyoteiWebClient.post("/talents", talent);

        await this.cacheStore.set("d1-talent-" + res.data.id, res.data, this.cacheTTLMs);
        await this.cacheStore.delete("d1-talents");
    }
    async update(id: number, talent: UpdateD1TalentDTO): Promise<void> {
        const res = await holoyoteiWebClient.patch("/talents/" + id, talent);

        await this.cacheStore.set("d1-talent-" + res.data.id, res.data, this.cacheTTLMs);
        await this.cacheStore.delete("d1-talents");
    }
    async delete(id: number): Promise<void> {
        await holoyoteiWebClient.delete("/talents/" + id);

        await this.cacheStore.delete("d1-talent-" + id);
        await this.cacheStore.delete("d1-talents");
    }
}

export class HoloyoteiWebAPIProgramsResource implements IHoloyoteiWebAPIProgramsResource {
    private cacheTTLMs = DefaultCacheTTLMs;
    colaboTalents: HoloyoteiWebAPIColaboTalentsResource;
    constructor(private cacheStore: CacheStore) {
        this.colaboTalents = new HoloyoteiWebAPIColaboTalentsResource(cacheStore);
    }
    async list(): Promise<ProgramListResponse> {
        const cacheData = await this.cacheStore.get<ProgramListResponse>("d1-programs");
        if (cacheData) {
            return cacheData;
        }

        const response = await holoyoteiWebClient.get<ProgramListResponse>("/programs");

        await this.cacheStore.set("d1-programs", response.data, this.cacheTTLMs);
        return response.data;
    }
    async get(id: number): Promise<D1Program | null> {
        const cacheData = await this.cacheStore.get<D1Program>("d1-program-" + id);
        if (cacheData) {
            return cacheData;
        }

        const response = await holoyoteiWebClient.get<D1Program>("/programs/" + id, {
            validateStatus: (status) => status === 200 || status === 404,
        });
        if (response.status === 404) {
            return null;
        }

        await this.cacheStore.set("d1-program-" + id, response.data, this.cacheTTLMs);
        return response.data;
    }
    async create(program: CreateD1ProgramDTO): Promise<void> {
        const res = await holoyoteiWebClient.post("/programs", program);

        await this.cacheStore.set("d1-program-" + res.data.id, res.data, this.cacheTTLMs);
        await this.cacheStore.delete("d1-programs");
    }
    async update(id: number, program: UpdateD1ProgramDTO): Promise<void> {
        const res = await holoyoteiWebClient.patch("/programs/" + id, program);

        await this.cacheStore.set("d1-program-" + res.data.id, res.data, this.cacheTTLMs);
        await this.cacheStore.delete("d1-programs");
    }
    async delete(id: number): Promise<void> {
        await holoyoteiWebClient.delete("/programs/" + id);

        await this.cacheStore.delete("d1-program-" + id);
        await this.cacheStore.delete("d1-programs");
    }
}

export class HoloyoteiWebAPIColaboTalentsResource implements IHoloyoteiWebAPIColaboTalentsResource {
    private cacheTTLMs = DefaultCacheTTLMs;
    constructor(private cacheStore: CacheStore) {}
    async list(programId: number): Promise<ColaboTalentListResponse> {
        const cacheData = await this.cacheStore.get<ColaboTalentListResponse>(
            "d1-program-" + programId + "-colabo-talents"
        );
        if (cacheData) {
            return cacheData;
        }

        const response = await holoyoteiWebClient.get<ColaboTalentListResponse>(
            "/programs/" + programId + "/colabo-talents"
        );

        await this.cacheStore.set("d1-program-" + programId + "-colabo-talents", response.data, this.cacheTTLMs);
        return response.data;
    }
    async set(programId: number, talentIdList: number[]): Promise<void> {
        await holoyoteiWebClient.put("/programs/" + programId + "/colabo-talents", {
            talentId: talentIdList.join(","),
        });

        await this.cacheStore.delete("d1-program-" + programId + "-colabo-talents");
    }
}
