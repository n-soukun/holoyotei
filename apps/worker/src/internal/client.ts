/**
 * 内部APIのクライアント。apps/web・apps/admin から import して使う。
 * レスポンスの型は worker の services が返す Prisma の型から自動で導かれる
 * （JSON になるため Date は string になる）。
 *
 * このファイルは worker の実行時コードを import しないこと（型だけを参照する）。
 */
import { hc } from "hono/client";
import type { InferResponseType } from "hono/client";
import type { InternalApi } from "./index.js";

export type { InternalApi };

export type InternalApiClientOptions = {
    baseUrl: string;
    /** 呼び出し元アプリの認証に使う `INTERNAL_API_TOKEN` */
    internalToken: string;
    /** ログイン中ならそのユーザーの Auth0 アクセストークン。`/me` 以下を呼ぶときは必須 */
    accessToken?: string | null | undefined;
};

export function createInternalApiClient({ baseUrl, internalToken, accessToken }: InternalApiClientOptions) {
    return hc<InternalApi>(baseUrl, {
        headers: {
            "X-Internal-Token": internalToken,
            ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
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
    Client["me"]["favorite-talents"]["activity"]["$get"],
    200
>["talents"][number];

export type UserResponse = InferResponseType<Client["me"]["$get"], 200>;

//==================== 管理用（/admin）のレスポンスの型 ====================//

type Admin = Client["admin"];

export type AdminSessionResponse = InferResponseType<Admin["session"]["$get"], 200>;
export type AdminProgramResponse = InferResponseType<Admin["programs"]["$get"], 200>["programs"][number];
export type AdminProgramDetailResponse = InferResponseType<Admin["programs"][":programId"]["$get"], 200>;
export type AdminTalentResponse = InferResponseType<Admin["talents"][":talentId"]["$get"], 200>;
export type AdminHoloRelationMapTalentResponse = InferResponseType<
    Admin["talents"]["export"]["$get"],
    200
>["talents"][number];
export type AdminChannelResponse = InferResponseType<Admin["talents"][":talentId"]["channels"][":channelId"]["$get"], 200>;
export type AdminUserResponse = InferResponseType<Admin["users"][":userId"]["$get"], 200>;
