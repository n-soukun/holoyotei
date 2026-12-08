/**
 * 内部APIのクライアント。apps/web などから import して使う。
 * レスポンスの型は worker の services が返す Prisma の型から自動で導かれる
 * （JSON になるため Date は string になる）。
 *
 * このファイルは worker の実行時コードを import しないこと（型だけを参照する）。
 */
import { hc } from "hono/client";
import type { InferResponseType } from "hono/client";
import type { InternalApi } from "./index.js";

export type { InternalApi };

export function createInternalApiClient(baseUrl: string, token: string) {
    return hc<InternalApi>(baseUrl, {
        headers: { Authorization: `Bearer ${token}` },
    });
}

export type InternalApiClient = ReturnType<typeof createInternalApiClient>;
type Client = InternalApiClient;

//==================== レスポンスの型 ====================//

export type ProgramWithTalentResponse = InferResponseType<Client["programs"]["$get"], 200>["programs"][number];
export type ProgramForPlayerResponse = InferResponseType<Client["programs"][":programId"]["$get"], 200>;
export type ProgramStatusResponse = InferResponseType<Client["programs"][":programId"]["status"]["$get"], 200>;
export type RecommendedProgramResponse = InferResponseType<Client["programs"]["recommended"]["$get"], 200>;

export type TalentSummaryResponse = InferResponseType<Client["talents"]["$get"], 200>["talents"][number];
export type TalentCardResponse = InferResponseType<Client["talents"][":talentId"]["$get"], 200>;
export type SidebarTalentResponse = InferResponseType<
    Client["users"][":userId"]["favorite-talents"]["activity"]["$get"],
    200
>["talents"][number];

export type UserResponse = InferResponseType<Client["users"][":userId"]["$get"], 200>;
