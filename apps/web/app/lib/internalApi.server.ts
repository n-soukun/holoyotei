import { createInternalApiClient } from "@holoyotei/worker/internal-api";
import { env } from "~/config/env";
import { getErrorResponse } from "~/utils/errorResponses";

/** worker の内部APIのクライアント。DB へのアクセスはすべてこれを経由する */
export const internalApi = createInternalApiClient(env.INTERNAL_API_URL, env.INTERNAL_API_TOKEN);

/**
 * 内部APIの失敗レスポンスを、web がクライアントに返すエラーレスポンスに変換する。
 * 400 / 404 はそのまま、それ以外は 500 にする。
 */
export function toErrorResponse(res: { status: number; url: string }): Response {
    if (res.status === 400 || res.status === 404) {
        return getErrorResponse(res.status);
    }
    console.error(`Internal API request failed: ${res.status} ${res.url}`);
    return getErrorResponse(500);
}
